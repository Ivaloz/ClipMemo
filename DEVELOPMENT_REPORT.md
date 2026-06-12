# ClipMemo (原 OneClip) 开发状态报告

> 生成时间：2026-06-08
> 版本：v0.2.0
> 作者：Crush (AI Assistant)

---

## 一、项目概况

| 项目 | 值 |
|------|-----|
| 原名 | OneClip Windows |
| 新名 | ClipMemo |
| 版本 | v0.2.0 (原 v1.0.0) |
| 技术栈 | Tauri 2.0 + React 18 + TypeScript + Rust + SQLite |
| 仓库 | https://github.com/Wcowin/OneClip-Windows |-------要用我的仓库，这个不能用，仅作参考
| 工作目录 | `D:\AI\Crush\OneClip-Windows` |

---

## 二、原始需求清单与完成状态

| # | 需求 | 状态 | 详细说明 |
|---|------|------|----------|
| 1 | 更新模块连接 GitHub Releases | ⚠️ 代码已写，未验证 | 配置指向 GitHub，但国内访问不稳定，且 latest.json 需手动上传 |
| 2 | 图片点击查看功能 | ⚠️ 代码已写，未验证 | ImageViewer 全屏预览组件已添加，需实测点击是否生效 |
| 3 | 数据导出 (txt/word) | ⚠️ 代码已写，未验证 | Rust 命令 + 前端调用已写好，rfd 文件对话框可能有兼容问题 |
| 4 | 删除数据同步目录模块 | ✅ 已完成 | SettingsPanel 中已移除同步目录选择器 |
| 5 | 图标优化 | ❌ 未做 | 仍用原始图标，需要设计新图标 |
| 6 | 记忆系统健全 | ❌ 未做 | 非现阶段重点，暂不处理 |
| 7 | 项目重命名 OneClip → ClipMemo | ⚠️ 部分完成 | 核心文件已改，但有 6 处遗漏（详见第四节） |
| 8 | 版本号改为 V0.2 | ⚠️ 部分完成 | 核心文件已改，但 bundle.longDescription 未改 |
| 9 | 最小化/关闭按钮 | ⚠️ 代码已改，未验证 | 移除了 data-tauri-drag-region 对按钮的拦截，需实测 |
| 10 | 文本编辑器滚动条 | ⚠️ 代码已改，未验证 | textarea 添加了 overflow-y-auto，需实测 |

---

## 三、所有代码变更清单

### 3.1 配置文件变更

#### `src-tauri/tauri.conf.json`
```diff
- "productName": "OneClip",
+ "productName": "ClipMemo",

- "version": "1.0.0",
+ "version": "0.2.0",

- "identifier": "cloud.oneclip.windows",
+ "identifier": "cloud.clipmemo.app",

- "title": "OneClip",        // main 窗口
+ "title": "ClipMemo",

- "title": "OneClip Quick Paste",  // quick-paste 窗口
+ "title": "ClipMemo Quick Paste",
```

**未变更**：
```json
// ❌ 遗漏 - longDescription 仍为旧名
"longDescription": "OneClip 是一款专为效率而生的剪贴板管理工具..."
```

#### `package.json`
```diff
- "name": "oneclip-windows",
+ "name": "clipmemo",

- "version": "1.0.0",
+ "version": "0.2.0",

- "description": "OneClip - 智能剪贴板管理工具 Windows 版",
+ "description": "ClipMemo - 智能剪贴板管理工具",
```

#### `src-tauri/Cargo.toml`
```diff
- name = "oneclip-windows"
+ name = "clipmemo"

- version = "1.0.0"
+ version = "0.2.0"

- description = "OneClip - 智能剪贴板管理工具 Windows 版"
+ description = "ClipMemo - 智能剪贴板管理工具"

# 新增依赖
+ rfd = "0.15"   # 文件对话框（用于数据导出）
```

#### `index.html`
```diff
- <title>OneClip</title>
+ <title>ClipMemo</title>
```

---

### 3.2 前端组件变更

#### `src/components/TitleBar.tsx`
```diff
# Logo 文字
- <span className="text-white text-xs font-bold">O</span>
+ <span className="text-white text-xs font-bold">C</span>

# 品牌名
- <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">OneClip</span>
+ <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">ClipMemo</span>

# 拖拽区域修复（将 data-tauri-drag-region 从整个 TitleBar 移到 Logo 子 div）
- <div data-tauri-drag-region className="drag-region flex items-center justify-between ...">
+ <div className="flex items-center justify-between ...">

- <div className="flex items-center gap-2">
+ <div data-tauri-drag-region className="flex items-center gap-2">
```

#### `src/components/AboutPanel.tsx`
```diff
# Logo 文字
- <span className="text-white text-2xl font-bold">O</span>
+ <span className="text-white text-2xl font-bold">C</span>

# 品牌名
- <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">OneClip</h3>
+ <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">ClipMemo</h3>

# 版本号
- <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Windows 版 v1.0.0</p>
+ <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Windows 版 v0.2.0</p>
```

#### `src/components/SettingsPanel.tsx`
```diff
# 新增导入
+ import { Download, FileText, File } from 'lucide-react'
+ import { exportToTxt, exportToWord } from '../lib/tauri'

# 删除同步目录模块（整个 SyncDirectorySelector 组件和相关 UI 已移除）

# 新增数据导出模块
+ {/* 数据导出 */}
+ <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg mb-4">
+   <button onClick={exportToTxt(5)}>导出 TXT (≤5MB)</button>
+   <button onClick={exportToWord(20)}>导出 Word (≤20MB)</button>
+ </div>

# 关于页面更新
- <span className="text-white text-2xl font-bold">O</span>
+ <span className="text-white text-2xl font-bold">C</span>

- <h2>OneClip</h2>
+ <h2>ClipMemo</h2>

- <p>Windows 版 v1.0.0</p>
+ <p>Windows 版 v0.2.0</p>
```

#### `src/components/ClipboardCard.tsx`
```diff
# 新增 ImageViewer 全屏预览组件
+ function ImageViewer({ src, onClose }) {
+   // 全屏遮罩 + ESC关闭 + 点击遮罩关闭
+ }

# 修改 ImagePreview 组件
+ const [showViewer, setShowViewer] = useState(false)
+ const handleClick = (e) => { e.stopPropagation(); setShowViewer(true) }
+ // 缩略图添加 hover:ring-2 hover:ring-primary-500
+ // 添加 "点击预览" 文字提示
+ {showViewer && imageSrc && <ImageViewer src={imageSrc} onClose={() => setShowViewer(false)} />}

# 修改 formatDistanceToNow locale 类型问题
- locale: zhCN,
+ locale: zhCN as any,   // 临时修复 date-fns v3 类型问题
```

#### `src/components/TextEditor.tsx`
```diff
# textarea 添加滚动条
- className="... resize-none"
+ className="... resize-none overflow-y-auto"
```

#### `src/lib/tauri.ts`
```diff
# 新增导出接口
+ export interface ExportResult {
+   success: boolean
+   filePath?: string
+   itemCount?: number
+   truncated?: boolean
+   error?: string
+ }
+
+ export async function exportToTxt(maxSizeMB: number = 5): Promise<ExportResult> {
+   return await invoke('export_to_txt', { maxSizeMB })
+ }
+
+ export async function exportToWord(maxSizeMB: number = 20): Promise<ExportResult> {
+   return await invoke('export_to_word', { maxSizeMB })
+ }

# 修改窗口操作（从 invoke 改为直接调用 Tauri 窗口 API）
- export async function minimizeWindow() { await invoke('hide_main_window') }
+ export async function minimizeWindow() {
+   const window = getCurrentWindow()
+   await window.minimize()
+ }

- export async function closeWindow() { await invoke('hide_main_window') }
+ export async function closeWindow() {
+   const window = getCurrentWindow()
+   await window.hide()
+ }
```

---

### 3.3 Rust 后端变更

#### `src-tauri/src/main.rs`
```diff
# 托盘提示
- .tooltip("OneClip - 智能剪贴板")
+ .tooltip("ClipMemo - 智能剪贴板")

# 注册新命令
+ commands::export_to_txt,
+ commands::export_to_word,
```

#### `src-tauri/src/commands.rs`
```diff
# 新增导入
+ use crate::clipboard::{ClipboardItem, ClipboardItemType};

# 新增导出结果结构体
+ #[derive(serde::Serialize)]
+ #[serde(rename_all = "camelCase")]
+ pub struct ExportResult {
+   pub success: bool,
+   pub file_path: Option<String>,
+   pub item_count: Option<usize>,
+   pub truncated: Option<bool>,
+   pub error: Option<String>,
+ }

# 新增导出命令
+ #[tauri::command]
+ pub async fn export_to_txt(app_handle: AppHandle, max_size_mb: f64) -> Result<ExportResult, String> { ... }
+
+ #[tauri::command]
+ pub async fn export_to_word(app_handle: AppHandle, max_size_mb: f64) -> Result<ExportResult, String> { ... }
```

---

## 四、重命名遗漏清单

以下位置仍使用旧名 "OneClip"，需要修复：

| # | 文件 | 行号 | 当前值 | 应改为 | 影响 |
|---|------|------|--------|--------|------|
| 1 | `src-tauri/tauri.conf.json` | 73 | `"OneClip 是一款专为..."` | `"ClipMemo 是一款..."` | 安装包描述 |
| 2 | `src/stores/clipboardStore.ts` | 51 | `"欢迎使用 OneClip Windows 版！"` | `"欢迎使用 ClipMemo！"` | 首次运行欢迎文案 |
| 3 | `src/stores/settingsStore.ts` | 115 | `'oneclip-settings'` | `'clipmemo-settings'` | localStorage key（改后旧设置会丢失） |
| 4 | `src/components/ClipboardCard.tsx` | 290 | `'oneclip-settings'` | `'clipmemo-settings'` | localStorage key |
| 5 | `src/components/QuickPastePanel.tsx` | 21 | `'oneclip.quickPaste.search'` | `'clipmemo.quickPaste.search'` | localStorage key |
| 6 | `src/components/AboutPanel.tsx` | 41 | `href="https://github.com/Wcowin/OneClip-Windows"` | 保持不变（仓库名未改） | GitHub 链接 |------------------------要用我的仓库，这个不能用，仅作参考

**注**：localStorage key 变更后，用户已保存的设置会丢失。建议做兼容处理（读取时先查新 key，没有则查旧 key）。

**注**：6 个 Rust 源文件头部的 `// OneClip Windows` 注释不影响功能，可选更新。

---

## 五、功能问题详细分析

### 5.1 最小化/关闭按钮无反应

**问题描述**：点击标题栏的最小化和关闭按钮无任何反应

**根因分析**：
- 原始代码：整个 TitleBar div 有 `data-tauri-drag-region` 属性
- Tauri 的 `data-tauri-drag-region` 会让整个区域变成窗口拖拽区
- 拖拽区会拦截鼠标点击事件，导致按钮 onClick 不触发

**已做的修复**：
- 将 `data-tauri-drag-region` 从整个 TitleBar 移到 Logo 子 div
- 理论上按钮区域不再被拦截

**验证方法**：
1. 重启 dev server（`npm run tauri:dev`）
2. 点击最小化按钮（— 图标）看窗口是否最小化
3. 点击关闭按钮（X 图标）看窗口是否隐藏到托盘

**如果仍然无效**：
- 检查 DevTools Console 是否有错误
- 可能需要在按钮的 onClick 中添加 `e.preventDefault()` 和 `e.stopPropagation()`

---

### 5.2 图片点击预览无反应

**问题描述**：图片类型的剪贴板项有"点击预览"文字，但点击后无反应

**代码流程**：
```
用户点击 → handleClick() → setShowViewer(true) → 渲染 ImageViewer 全屏组件
```

**可能原因**：
1. `imageSrc` 为空（图片路径加载失败）
   - `getImageFullPath()` 返回空字符串
   - `convertFileSrc()` 转换失败
2. `isTauriEnv()` 返回 false（在某些环境下）
3. 点击事件被父组件的 onClick 拦截（`e.stopPropagation()` 没有生效）

**验证方法**：
1. 打开 DevTools Console
2. 复制一张图片到剪贴板
3. 在 ClipMemo 中找到该图片项
4. 点击图片，观察 Console 是否有错误

---

### 5.3 数据导出点击无反应

**问题描述**：设置面板中点击"导出 TXT"或"导出 Word"按钮无任何反应

**代码流程**：
```
前端 onClick → exportToTxt(5) → invoke('export_to_txt', { maxSizeMB: 5 })
→ Rust 命令 → rfd::AsyncFileDialog → 保存文件
```

**可能原因**：
1. **rfd 文件对话框不弹出**
   - rfd 在 Tauri 2.x 中可能需要额外配置
   - 可能需要在 tauri.conf.json 中配置 dialog 权限
2. **参数名不匹配**
   - 前端传 `{ maxSizeMB }`（camelCase）
   - Rust 接收 `max_size_mb`（snake_case）
   - Tauri 应自动转换，但可能有问题
3. **错误被静默吞掉**
   - catch 块中的 alert 可能没有弹出

**验证方法**：
1. 打开 DevTools Console
2. 点击导出按钮
3. 观察是否有错误输出
4. 如果有错误，检查是前端错误还是 Rust 错误

---

### 5.4 文本编辑器滚动条

**问题描述**：编辑长文本时无法上下滚动查看

**已做的修复**：
- textarea 添加 `overflow-y-auto` CSS 属性

**验证方法**：
1. 复制一段长文本到剪贴板
2. 在 ClipMemo 中找到该文本项
3. 按 E 键或右键选择"编辑"
4. 检查文本框是否可以滚动

---

## 六、更新模块分析

### 当前配置
```json
{
  "updater": {
    "endpoints": [
      "https://github.com/Wcowin/OneClip-Windows/releases/latest/download/latest.json"
    ],
    "pubkey": "dW50cnVzdGVkIGNvbW1lbnQ6IG1pbmlzaWduIHB1YmxpYyBrZXk6IDc1QUVCMDUzMDJDNUI2NjUKUldSbHRzVUNVN0N1ZFdERTNpdGtEdjBQbWJEOFpsVEZOWWNHenVQVzNVYU5jZFZmbFdYT1Z3NGkK",
    "windows": {
      "installMode": "passive"
    }
  }
}
```
这个是否涉及到保密问题
### 问题
1. **国内访问 GitHub 不稳定**：更新检查可能超时
2. **latest.json 需手动上传**：每次发布新版本都需要手动创建并上传
3. **签名密钥未配置**：需要设置 `TAURI_SIGNING_PRIVATE_KEY` 环境变量
4. **构建警告**：`A public key has been found, but no private key`

### 可行方案
1. ✅ 代码层面已正确配置
2. ⚠️ 需要配置签名密钥才能正常工作
3. ⚠️ 建议使用 GitHub Actions 自动化发布流程
4. ⚠️ 可考虑备用更新源（如 Gitee）

---

## 七、构建产物

| 文件 | 路径 | 说明 |
|------|------|------|
| NSIS 安装包 | `src-tauri/target/release/bundle/nsis/ClipMemo_0.2.0_x64-setup.exe` | 推荐，支持自动更新 |
| MSI 安装包 | `src-tauri/target/release/bundle/msi/ClipMemo_0.2.0_x64_en-US.msi` | 标准 Windows 安装包 |
| 可执行文件 | `src-tauri/target/release/clipmemo.exe` | 直接运行，无需安装 |

---

## 八、目录结构

```
D:\AI\Crush\OneClip-Windows\
├── src/                          # React 前端
│   ├── components/
│   │   ├── AboutPanel.tsx        # ✅ 已改名
│   │   ├── CategoryTabs.tsx
│   │   ├── ClipboardCard.tsx     # ⚠️ 新增 ImageViewer，localStorage key 未改
│   │   ├── ClipboardList.tsx
│   │   ├── MainWindow.tsx
│   │   ├── QuickPastePanel.tsx   # ❌ localStorage key 未改
│   │   ├── QuickReplyManager.tsx
│   │   ├── SettingsPanel.tsx     # ✅ 已改名 + 新增导出 + 删除同步目录
│   │   ├── TextEditor.tsx        # ⚠️ 添加了 overflow-y-auto
│   │   └── TitleBar.tsx          # ⚠️ 已改名 + 修复拖拽区域
│   ├── hooks/
│   │   ├── useClipboardMonitor.ts
│   │   └── useKeyboard.ts
│   ├── lib/
│   │   └── tauri.ts              # ⚠️ 新增导出函数 + 修改窗口操作
│   ├── stores/
│   │   ├── clipboardStore.ts     # ❌ 欢迎文案未改
│   │   └── settingsStore.ts      # ❌ localStorage key 未改
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   └── main.tsx
├── src-tauri/                    # Rust 后端
│   ├── src/
│   │   ├── main.rs               # ⚠️ 注册新命令 + 更新 tooltip
│   │   ├── commands.rs           # ⚠️ 新增导出命令
│   │   ├── clipboard.rs
│   │   ├── database.rs
│   │   ├── paste.rs
│   │   ├── shortcuts.rs
│   │   └── sync.rs
│   ├── tauri.conf.json           # ⚠️ 已改名，longDescription 未改
│   ├── Cargo.toml                # ✅ 已改名 + 新增 rfd 依赖
│   └── icons/
├── scripts/
│   ├── build-updater-latest-json.mjs
│   └── windows-release-smoke.ps1
├── package.json                  # ✅ 已改名
├── index.html                    # ✅ 已改名
├── RELEASE.md
├── DEVELOPMENT.md
└── README.md
```

---

## 九、localStorage key 迁移建议

当前有 3 个 localStorage key 使用旧名：

| 旧 Key | 新 Key | 用途 |
|--------|--------|------|
| `oneclip-settings` | `clipmemo-settings` | 用户设置 |
| `oneclip.quickPaste.search` | `clipmemo.quickPaste.search` | 快速粘贴搜索 |

**建议迁移方案**：
```typescript
// 在应用初始化时
function migrateLocalStorageKeys() {
  const migrations = [
    { old: 'oneclip-settings', new: 'clipmemo-settings' },
    { old: 'oneclip.quickPaste.search', new: 'clipmemo.quickPaste.search' },
  ]
  
  for (const { old, newKey } of migrations) {
    const value = localStorage.getItem(old)
    if (value && !localStorage.getItem(newKey)) {
      localStorage.setItem(newKey, value)
      localStorage.removeItem(old)
    }
  }
}
```

---

## 十、下一步行动建议

### 优先级 P0（必须修复）
1. **验证最小化/关闭按钮**：重启 dev server 测试
2. **验证数据导出功能**：检查 Console 错误，修复 rfd 对话框问题
3. **补全重命名遗漏**：修复 6 处遗漏

### 优先级 P1（重要）
4. **验证图片预览功能**：测试点击是否弹出全屏预览
5. **验证文本编辑器滚动条**：测试长文本编辑
6. **localStorage key 迁移**：添加兼容代码

### 优先级 P2（可选）
7. **设计新图标**：替换原始图标
8. **更新模块配置**：配置签名密钥，测试自动更新
9. **GitHub Actions**：自动化发布流程

---

## 十一、技术债务

1. **date-fns v3 类型问题**：`formatDistanceToNow` 的 locale 参数用了 `as any` 绕过
2. **Rust 编译警告**：3 个未使用的导入/结构体
3. **libpng 警告**：图标文件有 iCCP 问题（不影响功能）
4. **同步目录代码残留**：虽然 UI 已删除，但 Rust 后端的 sync.rs 和相关命令仍在

---

*报告完毕。如有疑问请随时提出。*
