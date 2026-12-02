// ファイアバー：作る・入れる・動かす・描く（足すものの形）

const BALL_COUNT = 5;    // 1本の火の玉の数
const BALL_GAP = 20;     // 火の玉の間（px）
const BALL_SIZE = 14;    // 火の玉の大きさ（当たり判定は四角）

// ① 作る：中心・今の角度・回る速さ（ラジアン/秒）
function createBar(cx, cy, speed) {
  return { cx: cx, cy: cy, angle: 0, speed: speed };
}

// ② 入れる
let bars = [];

// 最初の値（★ main.js の resetGame から呼ばれる）
function resetBars() {
  bars = [];
  bars.push(createBar(320, 190, 1.5));
}

// 1本の火の玉の場所を、四角（x・y・w・h）の配列にして返す（９-３の式）
function ballsOf(bar) {
  const balls = [];
  for (let i = 1; i <= BALL_COUNT; i++) {
    const dist = i * BALL_GAP;
    const x = bar.cx + Math.cos(bar.angle) * dist;
    const y = bar.cy + Math.sin(bar.angle) * dist;
    balls.push({ x: x - BALL_SIZE / 2, y: y - BALL_SIZE / 2, w: BALL_SIZE, h: BALL_SIZE });
  }
  return balls;
}

// ③ 動かす
function updateBars(dt) {
  for (const bar of bars) {
    bar.angle = bar.angle + bar.speed * dt;
  }
}

// ④ 描く
function drawBars() {
  for (const bar of bars) {
    ctx.fillStyle = "#64748b";
    ctx.fillRect(bar.cx - 5, bar.cy - 5, 10, 10);
    ctx.fillStyle = "#f97316";
    for (const ball of ballsOf(bar)) {
      ctx.fillRect(ball.x, ball.y, ball.w, ball.h);
    }
  }
}