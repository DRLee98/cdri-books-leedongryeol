import { useState } from 'react'

const STORAGE_KEY = 'cdri-books:search-history'
const MAX_HISTORY = 8

/** 최근에 검색한 순서로 최대 8개의 검색어를 저장한다. 브라우저를 다시 열어도 유지된다. */
export function useSearchHistory() {
  const [history, setHistory] = useState(readHistory)

  const update = (next: string[]) => {
    setHistory(next)
    writeHistory(next)
  }

  /** 이미 있는 검색어는 중복으로 쌓지 않고 맨 위로 올린다. */
  const add = (keyword: string) => {
    update([keyword, ...history.filter((item) => item !== keyword)].slice(0, MAX_HISTORY))
  }

  const remove = (keyword: string) => {
    update(history.filter((item) => item !== keyword))
  }

  return { history, add, remove }
}

// 저장된 값이 깨졌거나 저장소를 쓸 수 없는 환경이면 빈 기록으로 시작한다.
function readHistory(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    if (!Array.isArray(saved)) return []
    return saved.filter((item) => typeof item === 'string').slice(0, MAX_HISTORY)
  } catch {
    return []
  }
}

function writeHistory(history: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
  } catch {
    // 저장하지 못해도 검색은 계속할 수 있어야 한다.
  }
}
