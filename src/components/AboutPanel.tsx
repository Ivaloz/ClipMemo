import { X, Github, Globe } from 'lucide-react'

interface AboutPanelProps {
  isOpen: boolean
  onClose: () => void
}

export default function AboutPanel({ isOpen, onClose }: AboutPanelProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30" onClick={onClose}>
      <div 
        className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-80 p-6"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">关于</h2>
          <button onClick={onClose} className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        <div className="text-center mb-5">
          <img src="/logo.png" alt="ClipMemo" className="w-16 h-16 mx-auto mb-3 rounded-2xl object-cover" />
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">ClipMemo</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">智能剪贴板管理工具</p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Windows 版 v0.2.0</p>
        </div>

        <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
          <p><span className="text-gray-400">作者：</span>Ivaloz</p>
          <p><span className="text-gray-400">框架：</span>Tauri 2.0 + React + Rust</p>
          <p><span className="text-gray-400">协议：</span>MIT License</p>
        </div>

        <div className="flex gap-2 mt-5">
          <a 
            href="https://github.com/Ivaloz/ClipMemo" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 text-sm text-gray-700 dark:text-gray-200 transition-colors"
          >
            <Github className="w-4 h-4" />
            GitHub
          </a>
          <a 
            href="mailto:idcade@163.com"
            target="_blank" 
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 text-sm text-gray-700 dark:text-gray-200 transition-colors"
          >
            <Globe className="w-4 h-4" />
            邮箱
          </a>
        </div>

        {/* 打赏二维码 */}
        <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-700 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">请作者喝杯咖啡 ☕</p>
          <img 
            src="/wechat-pay.jpg" 
            alt="微信打赏" 
            className="w-32 h-32 mx-auto rounded-lg object-cover border border-gray-200 dark:border-gray-600"
          />
          <p className="text-[10px] text-gray-300 dark:text-gray-600 mt-1.5">自愿随意打赏，不影响功能使用</p>
        </div>
      </div>
    </div>
  )
}
