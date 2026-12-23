import { type ReactNode, type RefObject, useEffect, useLayoutEffect, useRef } from 'react'
import closeIcon from '@/assets/icons/close-gray.svg'
import { IconButton } from '@/components/common/IconButton/IconButton'

interface PopoverProps {
  /** 스크린 리더가 읽을 이름 */
  label: string
  isOpen: boolean
  /** X, 바깥 클릭, Esc로 닫으려 할 때 호출한다. */
  onClose: () => void
  /** 기준이 되는 버튼. 이 아래 가운데에 상자가 뜬다. */
  trigger: ReactNode
  children: ReactNode
}

/** 버튼 아래에 뜨는 상자. 닫히면 내용을 제거하므로 입력하던 값도 초기화된다. */
export function Popover({ label, isOpen, onClose, trigger, children }: PopoverProps) {
  const triggerRef = useRef<HTMLDivElement>(null)

  return (
    <div className="relative w-fit">
      <div ref={triggerRef}>{trigger}</div>
      {isOpen && (
        <PopoverPanel label={label} onClose={onClose} triggerRef={triggerRef}>
          {children}
        </PopoverPanel>
      )}
    </div>
  )
}

interface PopoverPanelProps {
  label: string
  onClose: () => void
  triggerRef: RefObject<HTMLDivElement | null>
  children: ReactNode
}

function PopoverPanel({ label, onClose, triggerRef, children }: PopoverPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  // 열리면 입력창(없으면 첫 번째 요소)으로 포커스를 옮기고, 닫힐 때 포커스가 안에 있었다면 버튼으로 돌려준다.
  useLayoutEffect(() => {
    const panel = panelRef.current
    const triggerButton = triggerRef.current?.querySelector<HTMLElement>('button')
    const firstElement =
      panel?.querySelector<HTMLElement>('input, textarea') ??
      panel?.querySelector<HTMLElement>('button, select, a[href]')
    firstElement?.focus()

    return () => {
      if (panel?.contains(document.activeElement)) triggerButton?.focus()
    }
  }, [triggerRef])

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      // 버튼을 누른 경우는 버튼의 onClick이 여닫기를 처리한다.
      const isInside = panelRef.current?.contains(target) || triggerRef.current?.contains(target)
      if (!isInside) onClose()
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose, triggerRef])

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-label={label}
      tabIndex={-1}
      className="absolute top-full left-1/2 z-20 mt-3.75 -translate-x-1/2 rounded-lg bg-white px-6 pt-10 pb-9 shadow-[0_4px_20px_rgb(0_0_0/0.12)] outline-none"
    >
      {children}
      {/* 열렸을 때 내용이 먼저 포커스를 받도록 X는 마지막에 둔다. */}
      <div className="absolute top-1.5 right-1.5">
        <IconButton label="닫기" size="sm" onClick={onClose}>
          <img src={closeIcon} alt="" />
        </IconButton>
      </div>
    </div>
  )
}
