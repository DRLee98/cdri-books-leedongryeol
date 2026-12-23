import { Outlet } from 'react-router'
import { Header } from './Header'

export function Layout() {
  return (
    <>
      <Header />
      {/* 최대 너비 960px + 좌우 여백 24px씩 */}
      <main className="mx-auto max-w-252 px-6 pt-19.5 pb-20">
        <Outlet />
      </main>
    </>
  )
}
