import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/index.css'

// localStorage key 迁移：OneClip → ClipMemo（React 渲染前执行一次）
function migrateLocalStorageKeys() {
  const migrations: Array<[string, string]> = [
    ['oneclip-settings', 'clipmemo-settings'],
    ['oneclip.quickPaste.search', 'clipmemo.quickPaste.search'],
    ['oneclip.quickPaste.category', 'clipmemo.quickPaste.category'],
  ]
  for (const [oldKey, newKey] of migrations) {
    const value = localStorage.getItem(oldKey)
    if (value !== null && localStorage.getItem(newKey) === null) {
      localStorage.setItem(newKey, value)
      localStorage.removeItem(oldKey)
    }
  }
}
migrateLocalStorageKeys()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
