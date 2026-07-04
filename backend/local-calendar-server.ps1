param(
    [switch]$NoBrowser
)

$ErrorActionPreference = 'Stop'

$BackendDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$Root = Split-Path -Parent $BackendDir
$HtmlFile = Join-Path $Root 'todo-calendar-v6.html'
$DataFile = Join-Path $Root 'data\todo-calendar-v6-data.json'
$AppProfileDir = Join-Path $Root '.calendar-app-profile'
$StartPort = 8765
$EndPort = 8785
$script:LastPingAt = Get-Date
$script:ServerStartedAt = Get-Date
$script:HasReceivedPing = $false
$script:ShouldStop = $false

function Find-HeaderEnd {
    param([byte[]]$Bytes, [int]$Length)

    for ($i = 0; $i -le $Length - 4; $i++) {
        if ($Bytes[$i] -eq 13 -and $Bytes[$i + 1] -eq 10 -and $Bytes[$i + 2] -eq 13 -and $Bytes[$i + 3] -eq 10) {
            return $i
        }
    }
    return -1
}

function Read-Request {
    param([System.Net.Sockets.NetworkStream]$Stream)

    $buffer = New-Object byte[] 8192
    $memory = [System.IO.MemoryStream]::new()
    $headerEnd = -1

    while ($headerEnd -lt 0) {
        try {
            $read = $Stream.Read($buffer, 0, $buffer.Length)
        } catch {
            return $null
        }
        if ($read -le 0) {
            return $null
        }
        $memory.Write($buffer, 0, $read)
        $bytes = $memory.ToArray()
        $headerEnd = Find-HeaderEnd -Bytes $bytes -Length $bytes.Length
    }

    $allBytes = $memory.ToArray()
    $headerText = [System.Text.Encoding]::ASCII.GetString($allBytes, 0, $headerEnd)
    $lines = $headerText -split "`r`n"
    $requestParts = $lines[0] -split ' '
    if ($requestParts.Length -lt 2) {
        return $null
    }

    $headers = @{}
    foreach ($line in $lines[1..($lines.Length - 1)]) {
        $colon = $line.IndexOf(':')
        if ($colon -gt 0) {
            $key = $line.Substring(0, $colon).Trim().ToLowerInvariant()
            $value = $line.Substring($colon + 1).Trim()
            $headers[$key] = $value
        }
    }

    $contentLength = 0
    if ($headers.ContainsKey('content-length')) {
        $contentLength = [int]$headers['content-length']
    }

    $bodyStart = $headerEnd + 4
    while (($allBytes.Length - $bodyStart) -lt $contentLength) {
        try {
            $read = $Stream.Read($buffer, 0, $buffer.Length)
        } catch {
            break
        }
        if ($read -le 0) {
            break
        }
        $memory.Write($buffer, 0, $read)
        $allBytes = $memory.ToArray()
    }

    $body = ''
    if ($contentLength -gt 0 -and $allBytes.Length -ge ($bodyStart + $contentLength)) {
        $body = [System.Text.Encoding]::UTF8.GetString($allBytes, $bodyStart, $contentLength)
    }

    return @{
        Method = $requestParts[0].ToUpperInvariant()
        Path = ([uri]"http://localhost$($requestParts[1])").AbsolutePath
        Body = $body
    }
}

function Send-Response {
    param(
        [System.Net.Sockets.NetworkStream]$Stream,
        [int]$StatusCode,
        [string]$Reason,
        [byte[]]$BodyBytes,
        [string]$ContentType
    )

    $header = "HTTP/1.1 $StatusCode $Reason`r`n" +
        "Content-Type: $ContentType`r`n" +
        "Content-Length: $($BodyBytes.Length)`r`n" +
        "Cache-Control: no-store`r`n" +
        "Connection: close`r`n" +
        "`r`n"

    $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
    $Stream.Write($headerBytes, 0, $headerBytes.Length)
    if ($BodyBytes.Length -gt 0) {
        $Stream.Write($BodyBytes, 0, $BodyBytes.Length)
    }
}

function Send-Text {
    param(
        [System.Net.Sockets.NetworkStream]$Stream,
        [int]$StatusCode,
        [string]$Reason,
        [string]$Text,
        [string]$ContentType = 'text/plain; charset=utf-8'
    )

    $bytes = [System.Text.Encoding]::UTF8.GetBytes($Text)
    Send-Response -Stream $Stream -StatusCode $StatusCode -Reason $Reason -BodyBytes $bytes -ContentType $ContentType
}

function Get-ContentType {
    param([string]$Path)

    $extension = [System.IO.Path]::GetExtension($Path).ToLowerInvariant()
    switch ($extension) {
        '.html' { return 'text/html; charset=utf-8' }
        '.css' { return 'text/css; charset=utf-8' }
        '.js' { return 'application/javascript; charset=utf-8' }
        '.json' { return 'application/json; charset=utf-8' }
        '.svg' { return 'image/svg+xml' }
        '.png' { return 'image/png' }
        '.jpg' { return 'image/jpeg' }
        '.jpeg' { return 'image/jpeg' }
        '.ico' { return 'image/x-icon' }
        default { return 'application/octet-stream' }
    }
}

function Send-StaticFile {
    param(
        [string]$RequestPath,
        [System.Net.Sockets.NetworkStream]$Stream
    )

    $relativePath = [uri]::UnescapeDataString($RequestPath.TrimStart('/')).Replace('/', [System.IO.Path]::DirectorySeparatorChar)
    if ([string]::IsNullOrWhiteSpace($relativePath)) {
        $relativePath = 'todo-calendar-v6.html'
    }

    $fullPath = [System.IO.Path]::GetFullPath((Join-Path $Root $relativePath))
    $rootPath = [System.IO.Path]::GetFullPath($Root)
    if (!$fullPath.StartsWith($rootPath, [System.StringComparison]::OrdinalIgnoreCase)) {
        Send-Text -Stream $Stream -StatusCode 403 -Reason 'Forbidden' -Text 'Forbidden'
        return
    }

    if (!(Test-Path -LiteralPath $fullPath -PathType Leaf)) {
        Send-Text -Stream $Stream -StatusCode 404 -Reason 'Not Found' -Text 'Not found'
        return
    }

    Send-Response -Stream $Stream -StatusCode 200 -Reason 'OK' -BodyBytes ([System.IO.File]::ReadAllBytes($fullPath)) -ContentType (Get-ContentType -Path $fullPath)
}

function Start-CalendarWindow {
    param([string]$Url)

    $edge = Get-Command 'msedge.exe' -ErrorAction SilentlyContinue
    $edgePaths = @(
        "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
        "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
        "$env:LOCALAPPDATA\Microsoft\Edge\Application\msedge.exe"
    )

    if (!$edge) {
        foreach ($path in $edgePaths) {
            if ($path -and (Test-Path -LiteralPath $path)) {
                $edge = @{ Source = $path }
                break
            }
        }
    }

    if ($edge) {
        if (!(Test-Path -LiteralPath $AppProfileDir)) {
            New-Item -ItemType Directory -Path $AppProfileDir | Out-Null
        }

        Start-Process -FilePath $edge.Source -ArgumentList @("--user-data-dir=$AppProfileDir", "--app=$Url", '--new-window') -PassThru
    } else {
        Start-Process $Url -PassThru
    }
}

function Handle-Request {
    param(
        [hashtable]$Request,
        [System.Net.Sockets.NetworkStream]$Stream
    )

    if ($Request.Method -eq 'GET' -and !$Request.Path.StartsWith('/api/')) {
        Send-StaticFile -RequestPath $Request.Path -Stream $Stream
        return
    }

    if ($Request.Method -eq 'GET' -and $Request.Path -eq '/api/data') {
        if (Test-Path -LiteralPath $DataFile) {
            $bytes = [System.IO.File]::ReadAllBytes($DataFile)
        } else {
            $bytes = [System.Text.Encoding]::UTF8.GetBytes('{}')
        }
        Send-Response -Stream $Stream -StatusCode 200 -Reason 'OK' -BodyBytes $bytes -ContentType 'application/json; charset=utf-8'
        return
    }

    if (($Request.Method -eq 'GET' -or $Request.Method -eq 'POST') -and $Request.Path -eq '/api/ping') {
        $script:LastPingAt = Get-Date
        $script:HasReceivedPing = $true
        Send-Text -Stream $Stream -StatusCode 200 -Reason 'OK' -Text '{"ok":true}' -ContentType 'application/json; charset=utf-8'
        return
    }

    if (($Request.Method -eq 'GET' -or $Request.Method -eq 'POST') -and $Request.Path -eq '/api/close') {
        $script:ShouldStop = $true
        Send-Text -Stream $Stream -StatusCode 200 -Reason 'OK' -Text '{"ok":true}' -ContentType 'application/json; charset=utf-8'
        return
    }

    if ($Request.Method -eq 'POST' -and $Request.Path -eq '/api/data') {
        try {
            $null = $Request.Body | ConvertFrom-Json
        } catch {
            Send-Text -Stream $Stream -StatusCode 400 -Reason 'Bad Request' -Text '{"error":"Invalid JSON"}' -ContentType 'application/json; charset=utf-8'
            return
        }

        $tempFile = "$DataFile.tmp"
        [System.IO.File]::WriteAllText($tempFile, $Request.Body, [System.Text.UTF8Encoding]::new($false))
        Move-Item -LiteralPath $tempFile -Destination $DataFile -Force
        Send-Text -Stream $Stream -StatusCode 200 -Reason 'OK' -Text '{"ok":true}' -ContentType 'application/json; charset=utf-8'
        return
    }

    Send-Text -Stream $Stream -StatusCode 404 -Reason 'Not Found' -Text 'Not found'
}

if (!(Test-Path -LiteralPath $HtmlFile)) {
    throw "Cannot find $HtmlFile"
}

$listener = $null
$port = $null

foreach ($candidate in $StartPort..$EndPort) {
    try {
        $listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $candidate)
        $listener.Start()
        $port = $candidate
        break
    } catch {
        if ($listener) {
            $listener.Stop()
        }
        if ($candidate -eq $EndPort) {
            throw
        }
    }
}

$url = "http://localhost:$port/todo-calendar-v6.html"
Write-Host "Local calendar server is running:"
Write-Host "  $url"
Write-Host "Data file:"
Write-Host "  $DataFile"
if (!$NoBrowser) {
    Start-CalendarWindow -Url $url | Out-Null
}

try {
    while (!$script:ShouldStop) {
        $now = Get-Date
        if ($script:HasReceivedPing -and (($now - $script:LastPingAt).TotalSeconds -gt 12)) {
            break
        }

        if (!$NoBrowser -and !$script:HasReceivedPing -and (($now - $script:ServerStartedAt).TotalSeconds -gt 60)) {
            break
        }

        if (!$listener.Pending()) {
            Start-Sleep -Milliseconds 100
            continue
        }

        $client = $listener.AcceptTcpClient()
        try {
            $client.ReceiveTimeout = 2000
            $client.SendTimeout = 2000
            $stream = $client.GetStream()
            $request = Read-Request -Stream $stream
            if ($request) {
                Handle-Request -Request $request -Stream $stream
            }
        } catch {
            try {
                Send-Text -Stream $stream -StatusCode 500 -Reason 'Internal Server Error' -Text "Server error: $($_.Exception.Message)"
            } catch {
            }
        } finally {
            $client.Close()
        }
    }
} finally {
    if ($listener) {
        $listener.Stop()
    }
}
