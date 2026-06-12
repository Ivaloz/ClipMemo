<p align="center">
  <img src="public/logo.png" width="120" height="120" alt="ClipMemo Logo" style="border-radius: 24px;">
</p>

<h1 align="center">ClipMemo</h1>

<p align="center">
  <strong>智能剪贴板管理工具 — Windows 版</strong>
</p>

<p align="center">
  高效管理你的每一次复制粘贴。自动记录、智能分类、秒级检索。
</p>

<p align="center">
  <a href="#功能特性">功能特性</a> •
  <a href="#截图预览">截图预览</a> •
  <a href="#安装使用">安装使用</a> •
  <a href="#快捷键">快捷键</a> •
  <a href="#开发指南">开发指南</a> •
  <a href="#技术架构">技术架构</a> •
  <a href="#更新方式">更新方式</a> •
  <a href="#贡献指南">贡献指南</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/platform-Windows%2010%20%2F%2011-blue?style=flat-square" alt="Platform">
  <img src="https://img.shields.io/badge/Tauri-2.11-orange?style=flat-square&logo=tauri" alt="Tauri">
  <img src="https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react" alt="React">
  <img src="https://img.shields.io/badge/Rust-1.70+-dea584?style=flat-square&logo=rust" alt="Rust">
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="License">
  <img src="https://img.shields.io/badge/version-0.2.0-blueviolet?style=flat-square" alt="Version">
</p>

---

## 功能特性

### 核心功能

| 功能 | 说明 |
|------|------|
| **剪贴板历史** | 自动记录复制的文本、图片、文件、链接、颜色，最多保存 10,000 条 |
| **智能分类** | 自动识别内容类型（文本/图片/文件/链接/颜色），支持分类标签页快速筛选 |
| **全文搜索** | 内容即时搜索，支持 Ctrl+F 快捷聚焦 |
| **置顶 & 收藏** | 重要内容置顶显示或加入收藏夹 |
| **快捷回复** | 保存常用文本片段，一键粘贴 |
| **图片预览** | 缩略图列表 + 点击查看高清原图，支持 ESC 关闭 |
| **数据导出** | 导出为 TXT / Word 格式 |
| **智能粘贴** | 支持自动粘贴、粘贴为纯文本 |

### 界面特性

| 功能 | 说明 |
|------|------|
| **深色 / 浅色模式** | 跟随系统或手动切换，一键切换 |
| **自定义标题栏** | 无边框窗口 + 自定义拖动区域 |
| **系统托盘** | 最小化到托盘后台运行，右键菜单快速操作 |
| **窗口置顶** | 一键置顶窗口，方便随时取用 |
| **键盘导航** | 完整的键盘快捷键支持，无需鼠标 |

### 高级功能

| 功能 | 说明 |
|------|------|
| **来源应用检测** | 显示内容来自哪个应用（如 Chrome、VS Code） |
| **排除应用** | 指定应用的复制内容不记录（如密码管理器） |
| **自动清理** | 定期清理超过 30 天的过期记录 |
| **缩略图生成** | 图片自动生成 200px 缩略图，节省存储空间 |
| **开机自启** | 系统启动时自动运行 |
| **应用内更新** | 基于 GitHub Releases 的自动更新机制 |

---

## 截图预览

> TODO: 添加截图

---

## 安装使用

### 方式一：下载安装包（推荐）

从 [Releases](https://github.com/Ivaloz/ClipMemo/releases) 页面下载最新版本：

| 安装包 | 说明 |
|--------|------|
| `ClipMemo_x.x.x_x64-setup.exe` | NSIS 安装包（推荐，支持自定义安装路径） |
| `ClipMemo_x.x.x_x64_en-US.msi` | MSI 安装包（适合企业批量部署） |

### 方式二：从源码构建

```powershell
# 克隆项目
git clone https://github.com/Ivaloz/ClipMemo.git
cd ClipMemo

# 安装依赖
npm install

# 开发模式运行
npm run tauri:dev

# 构建发布版本
npm run tauri:build
```

构建产物位于 `src-tauri/target/release/bundle/` 目录。

---

## 快捷键

### 全局快捷键

| 快捷键 | 功能 | 可自定义 |
|--------|------|:--------:|
| `Ctrl+Shift+V` | 呼出 / 隐藏主窗口 | ✅ |
| `Ctrl+;` | 呼出 / 隐藏快速粘贴面板 | ✅ |

### 窗口内快捷键

| 快捷键 | 功能 |
|--------|------|
| `↑` / `↓` | 上下选择条目 |
| `Enter` | 粘贴选中项到上一个活动窗口 |
| `Delete` | 删除选中项 |
| `Escape` | 关闭窗口 / 关闭预览 |
| `Ctrl+F` | 聚焦搜索框 |
| `E` | 编辑选中文本 |
| `1` - `9` | 快速粘贴前 9 项 |

---

## 技术架构

```
┌─────────────────────────────────────────────────┐
│                   ClipMemo                       │
├──────────────────────┬──────────────────────────┤
│    Frontend (React)  │    Backend (Rust)         │
│                      │                           │
│  React 18            │  Tauri 2.11               │
│  TypeScript          │  SQLite (rusqlite)        │
│  TailwindCSS         │  剪贴板监控 (Win32 API)    │
│  Zustand             │  全局快捷键               │
│  Lucide Icons        │  系统托盘                 │
│  date-fns            │  窗口管理                 │
│                      │  图片处理 (image crate)    │
│                      │  键盘模拟 (enigo)         │
│                      │  文件对话框 (rfd)         │
├──────────────────────┴──────────────────────────┤
│              SQLite 本地数据库                    │
│  clipboard_items 表 + settings 表 + FTS 全文索引  │
└─────────────────────────────────────────────────┘
```

### 技术栈详解

| 层级 | 技术 | 版本 | 用途 |
|------|------|------|------|
| **前端框架** | React | 18.2 | 组件化 UI |
| **类型系统** | TypeScript | 5.3 | 类型安全 |
| **构建工具** | Vite | 5.0 | 开发服务器 + 构建 |
| **样式方案** | TailwindCSS | 3.3 | 原子化 CSS |
| **状态管理** | Zustand | 4.4 | 轻量级状态管理 |
| **图标库** | Lucide React | 0.294 | 现代图标 |
| **后端框架** | Tauri | 2.11 | 跨平台原生应用 |
| **系统语言** | Rust | 1.70+ | 高性能后端 |
| **数据库** | SQLite | 3.x | 本地数据存储 |
| **键盘模拟** | enigo | 0.2 | 模拟 Ctrl+V 粘贴 |
| **图片处理** | image | 0.24 | 缩略图生成 |
| **文件对话框** | rfd | 0.15 | 导出文件选择器 |

### 项目结构

```
ClipMemo/
├── src/                          # React 前端源码
│   ├── main.tsx                  # 入口（含 localStorage 迁移）
│   ├── App.tsx                   # 主应用组件
│   ├── components/               # UI 组件
│   │   ├── TitleBar.tsx          # 自定义标题栏（窗口拖动）
│   │   ├── MainWindow.tsx        # 主窗口布局
│   │   ├── ClipboardList.tsx     # 剪贴板列表
│   │   ├── ClipboardCard.tsx     # 单条卡片（含图片预览）
│   │   ├── CategoryTabs.tsx      # 分类标签页
│   │   ├── QuickPastePanel.tsx   # 快速粘贴面板
│   │   ├── QuickReplyManager.tsx # 快捷回复管理
│   │   ├── SettingsPanel.tsx     # 设置面板
│   │   ├── TextEditor.tsx        # 文本编辑器
│   │   └── AboutPanel.tsx        # 关于面板
│   ├── hooks/                    # React Hooks
│   │   ├── useClipboardMonitor.ts # 剪贴板实时监控
│   │   └── useKeyboard.ts        # 键盘快捷键
│   ├── lib/                      # 工具库
│   │   └── tauri.ts              # Tauri API 封装层
│   ├── stores/                   # Zustand 状态管理
│   │   ├── clipboardStore.ts     # 剪贴板状态
│   │   └── settingsStore.ts      # 设置状态
│   ├── styles/                   # 全局样式
│   │   └── index.css             # TailwindCSS 入口
│   └── types/                    # TypeScript 类型
│       └── index.ts              # 核心类型定义
├── src-tauri/                    # Rust 后端源码
│   ├── src/
│   │   ├── main.rs               # 应用入口 + 窗口管理
│   │   ├── clipboard.rs          # 剪贴板监控（Win32 API）
│   │   ├── database.rs           # SQLite 数据库操作
│   │   ├── commands.rs           # Tauri 命令（前端调用）
│   │   ├── paste.rs              # 智能粘贴功能
│   │   ├── shortcuts.rs          # 全局快捷键管理
│   │   └── sync.rs               # 数据同步（预留）
│   ├── capabilities/
│   │   └── default.json          # Tauri 权限配置
│   ├── icons/                    # 应用图标（多尺寸）
│   ├── Cargo.toml                # Rust 依赖配置
│   └── tauri.conf.json           # Tauri 应用配置
├── public/                       # 静态资源
│   ├── logo.png                  # 应用 Logo
│   └── icon.png                  # 公共图标
├── scripts/                      # 构建脚本
│   ├── build-updater-latest-json.mjs
│   └── windows-release-smoke.ps1
├── package.json                  # Node.js 配置
├── vite.config.ts                # Vite 配置
├── tailwind.config.js            # TailwindCSS 配置
├── tsconfig.json                 # TypeScript 配置
├── LICENSE                       # MIT 许可证
└── README.md                     # 本文档
```

---

## 开发指南

### 环境要求

| 工具 | 版本 | 安装命令 |
|------|------|---------|
| **Node.js** | 18+ | `winget install OpenJS.NodeJS.LTS` |
| **Rust** | 1.70+ | `winget install Rustlang.Rust.MSVC` |
| **VS Build Tools** | 2022 | `winget install Microsoft.VisualStudio.2022.BuildTools` |
| **WebView2** | Win10 需要 | `winget install Microsoft.EdgeWebView2Runtime` |

> **VS Build Tools 安装后**：打开 Visual Studio Installer，勾选 **"使用 C++ 的桌面开发"** 工作负载。

### 开发命令

```powershell
# 安装依赖
npm install

# 启动开发服务器（热更新）
npm run tauri:dev

# 构建发布版本
npm run tauri:build

# 仅前端类型检查
npx tsc --noEmit

# 仅 Rust 检查
cargo check    # 在 src-tauri/ 目录下

# Windows 发布冒烟测试
npm run release:smoke:win
```

### Tauri 权限说明

ClipMemo 使用 Tauri 2 的 capabilities 系统管理权限，配置文件位于 `src-tauri/capabilities/default.json`：

| 权限 | 用途 |
|------|------|
| `core:window:allow-start-dragging` | 窗口拖动 |
| `core:window:allow-set-always-on-top` | 窗口置顶 |
| `fs:allow-read-file` | 读取图片文件（预览） |
| `dialog:default` | 文件导出对话框 |
| `clipboard-manager:default` | 剪贴板读写 |
| `global-shortcut:default` | 全局快捷键 |
| `autostart:default` | 开机自启 |
| `updater:default` | 应用内更新 |
| `notification:default` | 系统通知 |

---

## 更新方式

### 应用内更新（推荐）

1. 打开 **设置 → 关于**
2. 点击 **检查更新**
3. 发现新版本后点击 **下载并安装更新**
4. 按安装器提示完成升级

### 手动更新

1. 退出 ClipMemo（右键托盘图标 → 退出）
2. 从 [Releases](https://github.com/Ivaloz/ClipMemo/releases) 下载新版安装包
3. 运行安装包覆盖安装（数据自动保留）

> **维护者说明**：发布时需上传 `latest.json` 和 `.sig` 签名文件到 Release，详见 [RELEASE.md](./RELEASE.md)。

---

## 数据存储

| 数据 | 位置 | 格式 |
|------|------|------|
| 剪贴板历史 | `$APPDATA/ClipMemo/clipboard.db` | SQLite |
| 应用设置 | 浏览器 localStorage | JSON |
| 图片文件 | `$APPDATA/ClipMemo/images/{日期}/` | PNG/JPG |
| 缩略图 | 同图片目录，`_thumb` 后缀 | JPG |

### 数据兼容性

ClipMemo 与 macOS 版使用相同的 SQLite 数据结构，支持：

- 通过云盘（OneDrive、iCloud 等）同步 `clipboard.db`
- 跨平台数据迁移
- 导出为 TXT / Word 格式

---

## 常见问题

<details>
<summary><b>编译报错 "linker 'link.exe' not found"</b></summary>

未安装 Visual Studio Build Tools。安装后选择 **"C++ 桌面开发"** 工作负载：

```powershell
winget install Microsoft.VisualStudio.2022.BuildTools
```

然后打开 Visual Studio Installer，勾选 "使用 C++ 的桌面开发"。
</details>

<details>
<summary><b>运行时白屏</b></summary>

WebView2 未安装（Windows 10 需要，Windows 11 已内置）：

```powershell
winget install Microsoft.EdgeWebView2Runtime
```
</details>

<details>
<summary><b>剪贴板监控不工作</b></summary>

可能被安全软件拦截。尝试：
1. 以管理员身份运行
2. 将 ClipMemo 添加到安全软件白名单
3. 检查 Windows 剪贴板历史记录是否已开启（设置 → 剪贴板）
</details>

<details>
<summary><b>全局快捷键不生效</b></summary>

可能与其他应用快捷键冲突。在 **设置 → 快捷键** 中修改为其他组合键。
</details>

<details>
<summary><b>Tauri 版本不匹配警告</b></summary>

运行 `cargo update` 更新 Cargo.lock，确保 Rust crate 版本与 npm 包版本对齐：

```powershell
cd src-tauri
cargo update
```
</details>

---

## 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支：`git checkout -b feature/your-feature`
3. 提交更改：`git commit -m 'feat: add your feature'`
4. 推送到分支：`git push origin feature/your-feature`
5. 提交 Pull Request

### Commit 规范

使用 [Conventional Commits](https://www.conventionalcommits.org/) 格式：

```
feat: 新功能
fix: 修复 bug
docs: 文档更新
style: 代码格式调整
refactor: 重构
perf: 性能优化
test: 测试
chore: 构建/工具链
```

---

## 许可证

本项目采用 [MIT 许可证](LICENSE)。

```
MIT License

Copyright (c) 2026 Ivaloz

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software...
```

---

## 联系方式 & 打赏

- **作者**: Ivaloz
- **邮箱**: idcade@163.com

如果 ClipMemo 对你有帮助，可以请作者喝杯咖啡 ☕

<p align="center">
  <img src="public/wechat-pay.jpg" width="160" alt="微信打赏">
</p>
<p align="center">
  <em>自愿随意打赏，不影响功能使用</em>
</p>

---

<p align="center">
  如果 ClipMemo 对你有帮助，请给一个 ⭐ Star 支持一下！
</p>
