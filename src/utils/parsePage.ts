/** 주소의 page 값을 1 이상의 정수로 바꾼다. 없거나 잘못된 값이면 1이다. */
export function parsePage(value: string | null) {
  return Math.max(Math.trunc(Number(value)) || 1, 1)
}
