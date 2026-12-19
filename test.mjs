import assert from "node:assert/strict";
import logic from "./game-logic.js";

// 1. PERFECT 판정과 콤보 점수 검증
{
  const prev = { x: 90, width: 200 };
  const moving = { x: 93, width: 200 }; // 오차 3px <= 5px
  const res = logic.evaluatePlacement(prev, moving, 0);
  assert.equal(res.hit, true);
  assert.equal(res.perfect, true);
  assert.equal(res.combo, 1);
  assert.equal(res.points, 15);
  assert.equal(res.placed.width, 200);
}

// 2. 5연속 PERFECT 시 좁아진 블록이 다시 넓어지는지 검증
{
  const prev = { x: 120, width: 120 };
  const moving = { x: 120, width: 120 };
  const res = logic.evaluatePlacement(prev, moving, 4);
  assert.equal(res.perfect, true);
  assert.equal(res.combo, 5);
  assert.equal(res.expanded, true);
  assert.equal(res.placed.width, 130);
}

// 3. 부분 겹침 시 블록 절단과 콤보 초기화 검증
{
  const prev = { x: 100, width: 100 };
  const moving = { x: 140, width: 100 };
  const res = logic.evaluatePlacement(prev, moving, 3);
  assert.equal(res.hit, true);
  assert.equal(res.perfect, false);
  assert.equal(res.combo, 0);
  assert.equal(res.placed.x, 140);
  assert.equal(res.placed.width, 60);
  assert.equal(res.cutPiece.x, 200);
  assert.equal(res.cutPiece.width, 40);
}

// 4. 최소 너비 미만이면 게임 오버 판정
{
  const prev = { x: 100, width: 100 };
  const moving = { x: 195, width: 100 }; // 겹침 5px < 12px
  const res = logic.evaluatePlacement(prev, moving, 2);
  assert.equal(res.hit, false);
  assert.equal(res.placed, null);
}

// 5. 속도 상한선 검증
{
  assert.ok(logic.getSpeedForFloor(1) < logic.getSpeedForFloor(20));
  assert.equal(logic.getSpeedForFloor(100), 7.8);
}

// 6. 공유 카드 생성 검증
{
  const card = logic.buildShareCard({
    floor: 15,
    score: 280,
    maxCombo: 4,
    history: ["hit", "perfect", "perfect"]
  });
  assert.ok(card.includes("15층"));
  assert.ok(card.includes("🟦🟨🟨"));
}

// 7. 결제 완료 리다이렉트 해금 파라미터 검증
{
  assert.equal(logic.parseUnlockParam("?unlock=pass"), "pass");
  assert.equal(logic.parseUnlockParam("?foo=1&unlock=theme"), "theme");
  assert.equal(logic.parseUnlockParam("?unlock=all"), "all");
  assert.equal(logic.parseUnlockParam("?unlock=invalid"), null);
  assert.equal(logic.parseUnlockParam(""), null);
}

console.log("ALL 7 GAME LOGIC TESTS PASSED");
