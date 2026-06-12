# ClipMemo 本地开发指南

本指南帮助你在 Windows 机器上搭建开发环境、调试和构建 ClipMemo。

## 环境要求

| 工具 | 版本 | 安装命令 |
|------|------|---------|
| Node.js | 18+ | `winget install OpenJS.NodeJS.LTS` |
| Rust | 1.70+ | `winget install Rustlang.Rust.MSVC` |
| VS Build Tools | 2022 | `winget install Microsoft.VisualStudio.2022.BuildTools` |
| WebView2 | Win10 需要 | `winget install Microsoft.EdgeWebView2Runtime` |

> **VS Build Tools 安装后**：打开 Visual Studio Installer，勾选 **"使用 C++ 的桌面开发"** 工作负载。

## 快速开始

### 1. 克隆项目

```powershell
git clone https://github.com/Ivaloz/ClipMemo.git
cd ClipMemo
```

### 2. 安装依赖

```powershell
npm install
```

### 3. 开发模式运行

```powershell
npm run tauri:dev
```

首次运行会下载 Rust 依赖，可能需要几分钟。启动后会自动打开开发窗口。

### 4. 构建发布版本

```powershell
npm run tauri:build
```

构建产物位于 `src-tauri/target/release/bundle/` 目录。

## 开发调试

### 前端热更新

修改 `src/` 目录下的文件会自动热更新，无需重启应用。

### Rust 后端调试

修改 `src-tauri/src/` 目录下的文件会自动重新编译并重启应用。

### 查看日志

```powershell
# 开发模式日志
npm run tauri:dev 2>&1 | Tee-Object -FilePath dev.log

# 运行时日志
Get-Content "$env:APPDATA\ClipMemo\clipmemo.log" -Tail 50
```

## 常见问题

### 编译报错 "linker 'link.exe' not found"

未安装 Visual Studio Build Tools。安装后选择 "C++ 桌面开发" 工作负载。

### 运行时白屏

WebView2 未安装。运行 `winget install Microsoft.EdgeWebView2Runtime`。

### 剪贴板监控不工作

可能被安全软件拦截，尝试以管理员身份运行或添加到白名单。

### Tauri 版本不匹配警告

运行 `cargo update` 更新 Cargo.lock：

```powershell
cd src-tauri
cargo update
```

### 权限错误

检查 `src-tauri/capabilities/default.json` 是否包含所需的权限声明。

## 项目结构

```
ClipMemo/
├── src/                      # React 前端
│   ├── components/           # UI 组件
│   ├── hooks/                # React Hooks
│   ├── lib/                  # 工具库
│   ├── stores/               # Zustand 状态管理
│   ├── styles/               # 样式文件
│   └── types/                # TypeScript 类型
├── src-tauri/                # Rust 后端
│   ├── src/                  # Rust 源码
│   ├── capabilities/         # Tauri 权限配置
│   ├── icons/                # 应用图标
│   └── tauri.conf.json       # Tauri 配置
├── scripts/                  # 构建脚本
├── public/                   # 静态资源
└── package.json
```

## 调试技巧

1. **F12 打开 DevTools**：在 ClipMemo 窗口按 F12 可以打开浏览器开发者工具
2. **Console 日志**：前端代码中用 `console.log` 输出调试信息
3. **Rust 日志**：用 `log::info!()` / `log::debug!()` 输出后端日志
4. **数据库查看**：用 DB Browser for SQLite 打开 `$APPDATA/ClipMemo/clipboard.db`

## 提交代码

1. 创建特性分支：`git checkout -b feature/your-feature`
2. 提交更改：`git commit -m 'feat: add your feature'`
3. 推送到分支：`git push origin feature/your-feature`
4. 提交 Pull Request

---

如有问题，请提交 Issue: https://github.com/Ivaloz/ClipMemo/issues
或联系邮箱: idcade@163.com
