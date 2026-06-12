//
//  useClipboardMonitor.ts
//  ClipMemo
//
//  Created by Wcowin on 2025/12/12.
//  剪贴板监控 Hook - 仅使用事件监听
//

import { useEffect } from 'react'
import { useClipboardStore } from '../stores/clipboardStore'
import { useSettingsStore } from '../stores/settingsStore'
import { onClipboardChange } from '../lib/tauri'
import type { ClipboardItem } from '../types'

export function useClipboardMonitor(enabled = true) {
  const monitorEnabled = useSettingsStore((s) => s.monitorEnabled)

  useEffect(() => {
    if (!enabled || !monitorEnabled) return

    let unlisten: (() => void) | null = null
    let cancelled = false

    const setupListener = async () => {
      try {
        unlisten = await onClipboardChange((item: ClipboardItem) => {
          if (cancelled) return
          useClipboardStore.getState().addItem(item)
        })
      } catch (error) {
        console.warn('设置剪贴板事件监听失败:', error)
      }
    }
    setupListener()

    // 窗口聚焦时刷新（用户从其他应用切回来）
    const handleFocus = () => {
      if (cancelled) return
      useClipboardStore.getState().loadItems()
    }
    window.addEventListener('focus', handleFocus)

    return () => {
      cancelled = true
      if (unlisten) {
        try { unlisten() } catch {}
      }
      window.removeEventListener('focus', handleFocus)
    }
    // 刻意只依赖 enabled + monitorEnabled，避免 store 引用变化导致 effect 反复重建
  }, [enabled, monitorEnabled])
}
