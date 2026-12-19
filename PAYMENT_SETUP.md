# 결제 링크 연결 안내 (Gumroad 기준, 약 3분)

한국 거주 개인 기준으로 사업자등록 없이 가장 빠르게 실제 결제 링크를 발급할 수 있는 곳은 Gumroad입니다. (Stripe는 한국 직접 지원이 되지 않고, 토스페이먼츠는 사업자등록과 PG 심사가 필요합니다.)

보안과 정산 계좌 등록이 필요하므로 계정 로그인과 상품 생성은 현희가 직접 진행하고, 생성된 링크 3개만 알려 주면 `/Users/shimhyeonhee/side-projects/one-more-floor/config.js`에 넣어 바로 재배포합니다.

## Gumroad에서 만들 상품 3개 (그대로 복사해 붙여 넣기)

1. **무제한 부활 패스 + 광고 제거**
   - 상품명: `ONE MORE FLOOR - Unlimited Revive Pass & No Ads`
   - 가격: `$2.99` (단건 결제)
   - 설명: `Unlock unlimited revives and remove banner ads in ONE MORE FLOOR.`
   - 결제 완료 후 리다이렉트 URL: `https://hyeonheebee.github.io/one-more-floor/?unlock=pass`

2. **골드와 사이버 테마 팩**
   - 상품명: `ONE MORE FLOOR - Gold & Cyber Theme Pack`
   - 가격: `$1.99` (단건 결제)
   - 설명: `Unlock exclusive Gold and Cyber neon themes in ONE MORE FLOOR.`
   - 결제 완료 후 리다이렉트 URL: `https://hyeonheebee.github.io/one-more-floor/?unlock=theme`

3. **개발자 응원**
   - 상품명: `Support ONE MORE FLOOR Developer`
   - 가격: `$3` (원하는 금액 추가 입력 허용)
   - 설명: `Support future game modes and updates.`
   - 결제 완료 후 리다이렉트 URL: `https://hyeonheebee.github.io/one-more-floor/?unlock=all`

## 보안 참고
- 현재 자동 해금은 URL 파라미터(`?unlock=...`)를 쓰는 클라이언트 전용 방식입니다. 첫 2주 수요 검증용이며, 결제 건수가 실제 발생하면 서버 영수증 검증(Gumroad License Key API + Cloudflare Workers)으로 교체합니다.
