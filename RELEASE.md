# ClipMemo 发布与内置更新（GitHub Releases）

## 概述

ClipMemo 支持通过 GitHub Releases 进行应用内更新。用户在应用内点击"检查更新"即可自动下载并安装新版本。

## 发布流程

### 1. 生成签名密钥

```powershell
cargo tauri signer generate -w ~/.tauri/clipmemo.key
```

会输出公钥（`PUBLIC_KEY`），将公钥填入 `src-tauri/tauri.conf.json` 的 `plugins.updater.pubkey` 字段。

### 2. 设置环境变量

```powershell
# 私钥路径（签名用）
$env:TAURI_SIGNING_PRIVATE_KEY = "C:\Users\你的用户名\.tauri\clipmemo.key"

# 私钥密码（如果设置了的话）
$env:TAURI_SIGNING_PRIVATE_KEY_PASSWORD = ""
```

### 3. 构建发布版本

```powershell
npm run tauri:build
```

构建产物位于：
- `src-tauri/target/release/bundle/nsis/ClipMemo_*.exe`
- `src-tauri/target/release/bundle/msi/ClipMemo_*.msi`

### 4. 创建 GitHub Release

1. 在 GitHub 上创建新的 Release（Tag: `v0.2.0`）
2. 上传以下文件：
   - `ClipMemo_0.2.0_x64-setup.exe`（NSIS 安装包）
   - `ClipMemo_0.2.0_x64-setup.exe.sig`（NSIS 签名）
   - `ClipMemo_0.2.0_x64_en-US.msi`（MSI 安装包）
   - `ClipMemo_0.2.0_x64_en-US.msi.sig`（MSI 签名）
   - `latest.json`（更新元数据）

### 5. 生成 latest.json

```powershell
npm run release:latestjson:win
```

或手动生成：

```powershell
cargo tauri signer sign `
  --private-key ~/.tauri/clipmemo.key `
  --password "" `
  --url https://github.com/Ivaloz/ClipMemo/releases/download/v0.2.0/ClipMemo_0.2.0_x64-setup.exe `
  --signature-file .\src-tauri\target\release\bundle\nsis\ClipMemo_0.2.0_x64-setup.exe.sig `
  .\src-tauri\target\release\bundle\nsis\ClipMemo_0.2.0_x64-setup.exe
```

## 发布检查清单

- [ ] 版本号已更新（`package.json` + `Cargo.toml` + `tauri.conf.json`）
- [ ] 签名密钥已配置
- [ ] `npm run tauri:build` 成功
- [ ] 安装包已上传到 Release
- [ ] `latest.json` 已上传到 Release
- [ ] Release Notes 已编写

## 安装包类型

1. `ClipMemo_*.exe`（NSIS，推荐给普通用户）
2. `ClipMemo_*.msi`（企业环境常用）

## 故障排查

- **更新检查失败**：检查 `tauri.conf.json` 中的 `endpoints` URL 是否正确
- **签名验证失败**：确认公钥与私钥匹配
- **安装包下载失败**：检查 GitHub Release 是否公开可访问
