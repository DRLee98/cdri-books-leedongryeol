const ROW_COUNT = 10

/** 목록과 같은 높이의 자리 표시. 결과가 나타날 때 화면이 밀리지 않게 한다. */
export function BookListSkeleton() {
  return (
    <div aria-hidden className="animate-pulse">
      {Array.from({ length: ROW_COUNT }, (_, index) => (
        <div key={index} className="flex h-25 items-center border-b border-gray pr-4 pl-12">
          <div className="h-17 w-12 bg-light-gray" />
          <div className="ml-12 h-5 w-60 rounded bg-light-gray" />
          <div className="ml-auto h-5 w-18 rounded bg-light-gray" />
          <div className="ml-14 h-12 w-28.75 rounded-lg bg-light-gray" />
          <div className="ml-2 h-12 w-28.75 rounded-lg bg-light-gray" />
        </div>
      ))}
    </div>
  )
}
