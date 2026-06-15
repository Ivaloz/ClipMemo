# ClipMemo / 智能剪贴板

> A smart clipboard manager for Windows — log everything you copy, find it in seconds.
> 智能剪贴板管理工具 — 让每一次复制粘贴都有迹可循。

## Project Info / 项目信息

| Item / 项目 | Detail / 详情 |
|-------------|---------------|
| **Name / 名称** | ClipMemo |
| **Tech Stack / 技术栈** | Tauri 2 + React 18 + TypeScript + Rust + SQLite |
| **Author / 作者** | [Ivaloz](https://github.com/Ivaloz) |
| **Email** | idcade@163.com |
| **Repository** | https://github.com/Ivaloz/ClipMemo |

## Dev Conventions / 开发规范

- TypeScript strict mode / 严格模式
- TailwindCSS styling / 样式
- Zustand state management / 状态管理
- Conventional Commits / 提交规范

## Notes / 注意事项

- Changes in `src-tauri/` require rebuild / 修改 `src-tauri/` 需重新编译
- Changes in `src/` support hot reload / 修改 `src/` 支持热更新
- App data stored in `$APPDATA/ClipMemo/` / 应用数据存储在 `$APPDATA/ClipMemo/`
