/** 카카오 API는 절판 등으로 가격을 모르는 책의 가격을 0으로 준다. */
export function formatPrice(price: number) {
  return price > 0 ? `${price.toLocaleString('ko-KR')}원` : '가격 정보 없음'
}
