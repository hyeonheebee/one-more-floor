// 수익화 및 배포 설정 파일
// 실제 결제 링크(Gumroad, Stripe Payment Link, Toss 등)를 넣으면 즉시 실결제로 연결됩니다.
window.GAME_CONFIG = {
  gameName: "ONE MORE FLOOR",
  tagline: "정확히 쌓고, 한 층만 더 버티세요",
  // 빈 문자열이면 '결제 링크 연결 전 데모 모드'로 안내합니다.
  checkoutUrls: {
    revivePass: "", // 예: "https://buy.stripe.com/..." (무제한 부활 패스 $2.99)
    themePack: "",  // 예: "https://buy.stripe.com/..." (골드/네온 테마 팩 $1.99)
    tipJar: ""      // 예: "https://buymeacoffee.com/..." (개발자 응원 $3)
  },
  adSlotEnabled: true,
  experiment: {
    launchDate: "2026-12-19",
    killDate: "2027-01-02",
    keepMetric: "14일 내 방문자 500명 이상, 재방문율 20% 이상 또는 결제 클릭률 3% 이상"
  }
};
