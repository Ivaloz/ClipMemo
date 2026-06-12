/**
 * 更新包 latest.json 生成脚本
 * 
 * 用法：
 *   node scripts/build-updater-latest-json.mjs
 * 
 * 说明：
 *   读取 src-tauri/target/release/bundle/ 下的安装包和签名文件，
 *   生成 latest.json 供 Tauri updater 插件使用。
 */

import { readFileSync, writeFileSync, existsSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')

// 版本号（从 package.json 读取）
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf-8'))
const version = pkg.version

// 安装包路径
const nsisExe = join(root, `src-tauri/target/release/bundle/nsis/ClipMemo_${version}_x64-setup.exe`)
const nsisSig = join(root, `src-tauri/target/release/bundle/nsis/ClipMemo_${version}_x64-setup.exe.sig`)
const msiExe = join(root, `src-tauri/target/release/bundle/msi/ClipMemo_${version}_x64_en-US.msi`)
const msiSig = join(root, `src-tauri/target/release/bundle/msi/ClipMemo_${version}_x64_en-US.msi.sig`)

// 读取签名
function readSig(path) {
  if (!existsSync(path)) {
    console.warn(`Warning: signature file not found: ${path}`)
    return null
  }
  return readFileSync(path, 'utf-8').trim()
}

const nsisSignature = readSig(nsisSig)
const msiSignature = readSig(msiSig)

// 生成 latest.json
const latest = {
  version: `v${version}`,
  notes: 'ClipMemo 更新',
  pub_date: new Date().toISOString(),
  platforms: {
    'windows-x86_64': {
      signature: nsisSignature || '',
      url: `https://github.com/Ivaloz/ClipMemo/releases/download/v${version}/ClipMemo_${version}_x64-setup.exe`
    }
  }
}

const outPath = join(root, 'src-tauri/target/release/bundle/latest.json')
writeFileSync(outPath, JSON.stringify(latest, null, 2))
console.log(`Generated: ${outPath}`)
console.log(JSON.stringify(latest, null, 2))
