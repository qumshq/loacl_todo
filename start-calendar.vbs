Set shell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
appDir = fso.GetParentFolderName(WScript.ScriptFullName)
command = "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File " & Chr(34) & appDir & "\backend\local-calendar-server.ps1" & Chr(34)
shell.CurrentDirectory = appDir
shell.Run command, 0, False
