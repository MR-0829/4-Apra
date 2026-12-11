const SQUASH_TIME = 0.15; // 伸び縮みする時間（秒）

let squashTimer = 0; // 残り時間タイマー

// 最初の値に戻す
function resetSquash() {
  squashTimer = 0;
}

// 着地・敵を踏んだときに呼ぶ
function triggerSquash() {
  squashTimer = SQUASH_TIME;
}

// 毎フレームタイマーを減らす
function updateSquash(dt) {
  if (squashTimer > 0) {
    squashTimer = Math.max(0, squashTimer - dt);
  }
}

// 今の伸び縮み倍率（横 scaleX・縦 scaleY）を返す
function getSquashScale() {
  if (squashTimer <= 0) {
    return { scaleX: 1, scaleY: 1 };
  }
  const t = squashTimer / SQUASH_TIME; // 1 → 0 へ戻る
  return {
    scaleX: 1 + 0.45 * t, // 横に広げる
    scaleY: 1 - 0.4 * t,  // 縦につぶす
  };
}