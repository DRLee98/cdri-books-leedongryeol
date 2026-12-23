import { type KeyboardEvent, useId, useState } from 'react'
import chevronIcon from '@/assets/icons/chevron-down.svg'

interface SelectOption<T extends string> {
  label: string
  value: T
}

interface SelectProps<T extends string> {
  /** 스크린 리더가 읽을 이름 */
  label: string
  options: readonly SelectOption<T>[]
  // NoInfer: 값의 타입은 options에서만 정해지고, value와 onChange는 그 타입을 따른다.
  value: NoInfer<T>
  onChange: (value: NoInfer<T>) => void
}

export function Select<T extends string>({ label, options, value, onChange }: SelectProps<T>) {
  const listId = useId()
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  const selected = options.find((option) => option.value === value)
  const choices = options.filter((option) => option.value !== value)

  const open = () => {
    setActiveIndex(0)
    setIsOpen(true)
  }
  const close = () => setIsOpen(false)

  const select = (option: SelectOption<T> | undefined) => {
    if (option) onChange(option.value)
    close()
  }

  // 포커스는 항상 버튼에 두고, 방향키로는 강조할 항목만 바꾼다.
  const handleKeyDown = (event: KeyboardEvent) => {
    const isArrow = event.key === 'ArrowDown' || event.key === 'ArrowUp'

    if (!isOpen) {
      if (!isArrow) return
      event.preventDefault()
      open()
      return
    }

    if (isArrow) {
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      setActiveIndex(Math.min(Math.max(activeIndex + step, 0), choices.length - 1))
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      select(choices[activeIndex])
    } else if (event.key === 'Escape') {
      // 팝업 안에서 쓰일 때 목록만 닫고 팝업은 남겨둔다.
      event.preventDefault()
      event.stopPropagation()
      close()
    }
  }

  return (
    <div className="relative w-full">
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-activedescendant={isOpen ? `${listId}-${activeIndex}` : undefined}
        onClick={(event) => {
          // Safari는 버튼을 클릭해도 포커스하지 않아, 바깥을 눌렀을 때 onBlur가 불리지 않는다.
          event.currentTarget.focus()
          if (isOpen) close()
          else open()
        }}
        onKeyDown={handleKeyDown}
        onBlur={close}
        className="flex h-8 w-full items-center justify-between border-b border-gray pr-1 pl-2 text-body2-bold"
      >
        {selected?.label}
        <img src={chevronIcon} alt="" className="size-5" />
      </button>

      {isOpen && (
        <ul
          id={listId}
          role="listbox"
          aria-label={label}
          className="absolute inset-x-0 top-full z-10 mt-1.5 bg-white shadow-[0_0_4px_rgb(0_0_0/0.25)]"
        >
          {choices.map((option, index) => (
            <li
              key={option.value}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={false}
              // 누르는 순간 버튼이 포커스를 잃어 목록이 먼저 닫히는 것을 막는다.
              onMouseDown={(event) => event.preventDefault()}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => select(option)}
              className={`flex h-7.5 cursor-pointer items-center px-2 text-body2 text-text-secondary ${
                index === activeIndex ? 'bg-light-gray' : ''
              }`}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
