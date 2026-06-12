import { Search, Settings, Moon, Sun, X, Minus, Zap, RefreshCw, Pin } from 'lucide-react'
import { useSettingsStore } from '../stores/settingsStore'
import { useClipboardStore } from '../stores/clipboardStore'
import { minimizeWindow, closeWindow, setAlwaysOnTop } from '../lib/tauri'
import { getCurrentWindow } from '@tauri-apps/api/window'
import type { RefObject } from 'react'
import { useState } from 'react'

interface TitleBarProps {
  onOpenSettings: () => void
  onOpenQuickReply: () => void
  searchInputRef?: RefObject<HTMLInputElement>
}

/**
 * 自定义标题栏组件
 * 包含搜索框、深色模式切换、设置按钮和窗口控制
 */
export default function TitleBar({ onOpenSettings, onOpenQuickReply, searchInputRef }: TitleBarProps) {
  const { isDarkMode, toggleDarkMode } = useSettingsStore()
  const { searchKeyword, setSearchKeyword } = useClipboardStore()
  const [isPinned, setIsPinned] = useState(false)

  const handleTogglePin = async () => {
    const newState = !isPinned
    await setAlwaysOnTop(newState)
    setIsPinned(newState)
  }

  // 窗口控制函数
  const handleMinimize = async () => {
    await minimizeWindow()
  }

  const handleClose = async () => {
    await closeWindow()
  }

  const handleRefresh = async () => {
    await useClipboardStore.getState().loadItems()
  }

  // 在可拖动区域（logo、文字、空白区）按下时启动拖动
  const handleDragAreaMouseDown = (e: React.MouseEvent) => {
    // 只响应左键
    if (e.button !== 0) return
    e.stopPropagation()
    getCurrentWindow().startDragging()
  }

  return (
    <div className="flex items-center justify-between px-3 py-2 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 select-none">
      {/* 左侧：Logo 和搜索框（整块可拖动） */}
      <div
        onMouseDown={handleDragAreaMouseDown}
        className="flex items-center gap-3 flex-1 cursor-move"
      >
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="ClipMemo" className="w-6 h-6 rounded-lg object-cover" />
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
            ClipMemo
          </span>
        </div>

        {/* 搜索框（点击输入框本身不拖动） */}
        <div
          className="relative flex-1 max-w-xs"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="搜索剪贴板... (Ctrl+F)"
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-700 
                       border border-transparent rounded-lg cursor-text
                       focus:outline-none focus:border-primary-500 focus:bg-white dark:focus:bg-gray-600
                       text-gray-700 dark:text-gray-200 placeholder-gray-400"
          />
        </div>
      </div>

      {/* 右侧：工具按钮和窗口控制（不拖动） */}
      <div
        className="flex items-center gap-1"
        onMouseDown={(e) => e.stopPropagation()}
      >
        {/* 刷新按钮 */}
        <button
          onClick={handleRefresh}
          className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 
                     text-gray-500 dark:text-gray-400 transition-colors"
          title="刷新"
        >
          <RefreshCw className="w-4 h-4" />
        </button>

        {/* 置顶按钮 */}
        <button
          onClick={handleTogglePin}
          className={`p-1.5 rounded-lg transition-colors ${
            isPinned 
              ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-500' 
              : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400'
          }`}
          title={isPinned ? '取消置顶' : '窗口置顶'}
        >
          <Pin className="w-4 h-4" />
        </button>

        {/* 快捷回复按钮 */}
        <button
          onClick={onOpenQuickReply}
          className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 
                     text-gray-500 dark:text-gray-400 transition-colors"
          title="快捷回复管理"
        >
          <Zap className="w-4 h-4" />
        </button>

        {/* 深色模式切换 */}
        <button
          onClick={toggleDarkMode}
          className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 
                     text-gray-500 dark:text-gray-400 transition-colors"
          title={isDarkMode ? '切换到浅色模式' : '切换到深色模式'}
        >
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* 设置按钮 */}
        <button
          onClick={onOpenSettings}
          className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 
                     text-gray-500 dark:text-gray-400 transition-colors"
          title="设置"
        >
          <Settings className="w-4 h-4" />
        </button>

        {/* 分隔线 */}
        <div className="w-px h-4 bg-gray-200 dark:bg-gray-600 mx-1" />

        {/* 最小化 */}
        <button
          onClick={handleMinimize}
          className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 
                     text-gray-500 dark:text-gray-400 transition-colors"
          title="最小化"
        >
          <Minus className="w-4 h-4" />
        </button>

        {/* 关闭 */}
        <button
          onClick={handleClose}
          className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 
                     text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400 
                     transition-colors"
          title="关闭"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
