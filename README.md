# Todo Calendar

本项目已从单文件页面拆分为前端资源、后端脚本和本地数据三层。

## 目录结构

- `todo-calendar-v6.html`：应用入口 HTML，只保留页面结构和资源引用。
- `src/styles/app.css`：全局样式。
- `src/js/app.js`：前端应用逻辑。
- `backend/local-calendar-server.ps1`：本地 PowerShell 后端，负责静态文件和数据接口。
- `data/todo-calendar-v6-data.json`：本地用户数据。
- `start-calendar.vbs`：推荐双击启动入口，隐藏终端窗口。
- `start-calendar.bat`：备用启动入口。

## 启动

双击 `start-calendar.vbs`。

本地服务默认从 `8765` 开始寻找可用端口，并打开 `todo-calendar-v6.html`。
