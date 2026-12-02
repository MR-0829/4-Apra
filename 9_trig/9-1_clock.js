// 時計の秒針 ― 時刻 → 角度 → 針の先の位置

const cx = 200;   // 時計の中心
const cy = 200;
const R = 160;    // 文字盤の半径

function update(dt) {
  // 時計は dt を使わない。毎回、今の時刻から決め直す
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // 文字盤
  ctx.strokeStyle = "#e8eeff";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.stroke();
}