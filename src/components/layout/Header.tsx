import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { NavMenu } from '@/components/common/NavMenu/NavMenu'

export function Header() {
  const { pathname, search } = useLocation()

  // 다른 화면에 갔다가 메뉴로 돌아와도 보던 검색 결과가 나오도록 마지막 검색 조건을 기억한다.
  const [lastSearch, setLastSearch] = useState('')
  if (pathname === '/' && search !== lastSearch) setLastSearch(search)

  return (
    <header>
      {/* 최대 너비 1600px + 좌우 여백 24px씩 */}
      <div className="mx-auto grid h-20 max-w-412 grid-cols-[1fr_auto_1fr] items-center gap-6 px-6">
        <Link to="/" className="justify-self-start text-title1 whitespace-nowrap">
          CERTICOS BOOKS
        </Link>
        <NavMenu
          label="주요 메뉴"
          items={[
            { label: '도서 검색', to: `/${lastSearch}` },
            { label: '내가 찜한 책', to: '/favorites' },
          ]}
        />
      </div>
    </header>
  )
}
