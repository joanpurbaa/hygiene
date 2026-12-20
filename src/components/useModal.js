import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../motion'

const EXIT_MS = 200

// Native <dialog> with an exit animation: parent state says open/closed,
// this hook plays the exit before calling dialog.close().
export const useModal = (open, onRequestClose) => {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return undefined
    if (open) {
      dialog.classList.remove('is-closing')
      if (!dialog.open) dialog.showModal()
      return undefined
    }
    if (!dialog.open) return undefined
    if (prefersReducedMotion()) {
      dialog.close()
      return undefined
    }
    dialog.classList.add('is-closing')
    const timer = window.setTimeout(() => {
      dialog.classList.remove('is-closing')
      dialog.close()
    }, EXIT_MS)
    return () => window.clearTimeout(timer)
  }, [open])

  return {
    ref,
    onCancel: (e) => {
      e.preventDefault()
      onRequestClose()
    },
    onClick: (e) => {
      if (e.target === ref.current) onRequestClose()
    },
  }
}
