// 순수 게임 로직 (브라우저와 Node.js 자동 테스트 공용)
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.GameLogic = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  const PERFECT_TOLERANCE = 5; // px
  const COMBO_EXPAND_STEP = 5; // 5연속 PERFECT마다 블록 너비 회복
  const COMBO_EXPAND_BONUS = 10; // 회복 px
  const BASE_WIDTH = 200;
  const MIN_WIDTH = 12;

  function evaluatePlacement(prevBlock, movingBlock, currentCombo, baseWidth = BASE_WIDTH) {
    const prevLeft = prevBlock.x;
    const prevRight = prevBlock.x + prevBlock.width;
    const currLeft = movingBlock.x;
    const currRight = movingBlock.x + movingBlock.width;

    const diff = Math.abs(currLeft - prevLeft);

    // 1. PERFECT 판정 (오차 이내)
    if (diff <= PERFECT_TOLERANCE) {
      const nextCombo = currentCombo + 1;
      let nextWidth = prevBlock.width;
      let expanded = false;

      if (nextCombo % COMBO_EXPAND_STEP === 0 && nextWidth < baseWidth) {
        nextWidth = Math.min(baseWidth, nextWidth + COMBO_EXPAND_BONUS);
        expanded = true;
      }

      const nextX = prevBlock.x - (nextWidth - prevBlock.width) / 2;
      const points = 10 + nextCombo * 5;

      return {
        hit: true,
        perfect: true,
        expanded,
        combo: nextCombo,
        points,
        placed: { x: nextX, width: nextWidth },
        cutPiece: null
      };
    }

    // 2. 겹치는 영역 계산
    const overlapLeft = Math.max(prevLeft, currLeft);
    const overlapRight = Math.min(prevRight, currRight);
    const overlapWidth = overlapRight - overlapLeft;

    if (overlapWidth < MIN_WIDTH) {
      return {
        hit: false,
        perfect: false,
        expanded: false,
        combo: 0,
        points: 0,
        placed: null,
        cutPiece: { x: currLeft, width: movingBlock.width }
      };
    }

    // 3. 잘려 나가는 조각 계산
    let cutPiece = null;
    if (currLeft < prevLeft) {
      cutPiece = { x: currLeft, width: prevLeft - currLeft };
    } else if (currRight > prevRight) {
      cutPiece = { x: prevRight, width: currRight - prevRight };
    }

    return {
      hit: true,
      perfect: false,
      expanded: false,
      combo: 0,
      points: 10,
      placed: { x: overlapLeft, width: overlapWidth },
      cutPiece
    };
  }

  function getSpeedForFloor(floor) {
    // 1층부터 부드럽게 가속, 최대 속도 제한
    return Math.min(7.8, 2.5 + floor * 0.14);
  }

  function buildShareCard(stats) {
    const { floor, score, maxCombo, history } = stats;
    const recent = (history || []).slice(-10);
    const blocks = recent
      .map((item) => (item === "perfect" ? "🟨" : "🟦"))
      .join("");
    const rank =
      floor >= 40
        ? "TOP 1% 건축왕"
        : floor >= 25
          ? "상위 10% 마스터"
          : floor >= 12
            ? "숙련 빌더"
            : "신입 빌더";

    return [
      `ONE MORE FLOOR | ${floor}층 (${rank})`,
      `점수 ${score}점 | 최대 콤보 ${maxCombo}`,
      blocks ? `최근 10층: ${blocks}` : "첫 층 도전!",
      "한 층만 더 쌓아볼래?"
    ].join("\n");
  }

  function parseUnlockParam(searchString) {
    if (!searchString) return null;
    const cleaned = searchString.startsWith("?") ? searchString.slice(1) : searchString;
    const params = new URLSearchParams(cleaned);
    const value = (params.get("unlock") || "").trim().toLowerCase();
    if (value === "pass" || value === "theme" || value === "all") {
      return value;
    }
    return null;
  }

  return {
    PERFECT_TOLERANCE,
    COMBO_EXPAND_STEP,
    BASE_WIDTH,
    MIN_WIDTH,
    evaluatePlacement,
    getSpeedForFloor,
    buildShareCard,
    parseUnlockParam
  };
});
