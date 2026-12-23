import { NavLink } from 'react-router'

interface NavMenuItem {
  label: string
  /** 이동할 주소 */
  to: string
}

interface NavMenuProps {
  /** 스크린 리더가 읽을 메뉴 이름 */
  label: string
  items: NavMenuItem[]
}

/** 화면을 이동하는 메뉴. 현재 메뉴는 주소를 기준으로 표시한다. */
export function NavMenu({ label, items }: NavMenuProps) {
  return (
    <nav aria-label={label}>
      <ul className="flex gap-14">
        {items.map((item) => (
          <li key={item.label}>
            <NavLink
              to={item.to}
              className="block border-b border-transparent pb-1 text-body1 whitespace-nowrap transition-opacity hover:opacity-70 aria-[current=page]:border-primary"
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
