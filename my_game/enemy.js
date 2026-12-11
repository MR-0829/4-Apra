// 敵：作る・入れる・動かす・描く（足すものの形）

const MAX_ENEMIES = 4;   // 敵は、同時にこの数まで
 
// ① 作る：敵を1体作って返す関数（呼ぶたびに、新しい敵が1体できる）
function createEnemy(x, vx) {
  return { x: x, y: floor.y - 32, w: 32, h: 32, vx: vx, alive: true };
}

// ② 入れる：敵をまとめて入れる配列（７-６で入れ直すので let）
let enemies = [];
let spawnTimer = 0;   // 敵を出すタイマー
let nextSpawn = 2;    // 次の敵を出すまでの時間（秒）

// 最初の敵を入れ直す（★ main.js の resetGame から呼ばれる）
function resetEnemies() {
  enemies = [];
  enemies.push(createEnemy(200, 80));
  enemies.push(createEnemy(380, -120));
  enemies.push(createEnemy(540, 60));

  const special = createEnemy(300, 80);   // 作る（ほかの敵と同じ）
  special.type = "hard";                // この敵だけが持つ値を足す
  special.hp = 2;
  enemies.push(special);
  // ↑ 授業でくじの敵を足した人は、その行（const special = … から enemies.push(special); まで）もここへ
  // 2回踏まないと倒せない敵②
  const special2 = createEnemy(460, -80);
  special2.type = "hard";
  special2.hp = 2;
  enemies.push(special2);

  // らせん移動する敵
  const spiral = createEnemy(120, 80);
  spiral.type = "spiral";
  spiral.cx = 120;
  spiral.cy = 150;
  spiral.angle = 0;
  spiral.radius = 40;
  spiral.rotateSpeed = 3;
  enemies.push(spiral);

  spawnTimer = 0;
  nextSpawn = 2;
}

// 敵を時間で出す（タイマーの形・くり返す）
function spawnEnemies(dt) {
  spawnTimer = spawnTimer + dt;
  if (spawnTimer >= nextSpawn) {
    if (enemies.length < MAX_ENEMIES) {
      // 左の端か右の端か、くじで決める
      if (Math.random() < 0.5) {
        enemies.push(createEnemy(0, 100));                    // 左の端から、右へ
      } else {
        enemies.push(createEnemy(canvas.width - 32, -100));   // 右の端から、左へ
      }
    }
    spawnTimer = 0;
    nextSpawn = Math.max(0.5, 1 + Math.random() * 2 - score * 0.05);
  }
}
 
// ③ 動かす：配列の敵を1体ずつ取り出して、同じ処理をする
function updateEnemies(dt) {
  for (const enemy of enemies) {

    if (enemy.type === "spiral") {
      // 中心を移動
      enemy.cx = enemy.cx + enemy.vx * dt;

      // 角度を増やす
      enemy.angle = enemy.angle + enemy.rotateSpeed * dt;

      // 敵の位置を計算
      enemy.x = enemy.cx + Math.cos(enemy.angle) * enemy.radius;
      enemy.y = enemy.cy + Math.sin(enemy.angle) * enemy.radius;

    } else {
      // 今までの通常敵の動き
      enemy.x = enemy.x + enemy.vx * dt;

      if (enemy.x < 0) {
        enemy.x = 0;
        enemy.vx = -enemy.vx;
      }
      if (enemy.x + enemy.w > canvas.width) {
        enemy.x = canvas.width - enemy.w;
        enemy.vx = -enemy.vx;
      }
    }
  }
}
// プレイヤーとぶつかったとき：上から落ちてきたときだけ、敵を倒す
function collideWithEnemies(prevBottom) {
  for (const enemy of enemies) {
    if (aabb(player, enemy) && prevBottom <= enemy.y && player.vy > 0) {
      player.y = enemy.y - player.h;  // ★追加：敵の上に位置を戻す
      if (enemy.type === "hard"){
        enemy.hp -= 1;
        if(enemy.hp <= 0){
          enemy.alive = false;
        }
      }else{
      enemy.alive = false;            // 倒した（状態を書き換える）
      }
      player.vy = -JUMP_SPEED / 2;    // 踏んだら、少し跳ねる
      score = score + 1;              // 点数を足す（★ main.js の score を書き換える）
      triggerSquash();                // ← 追加（敵を踏んだとき）
    } else if (aabb(player, enemy) && player.hitTimer <= 0) {
      player.hp = player.hp - 1;      // 横から当たった：HP を減らす（★ player.js の値を書き換える）
      player.hitTimer = HIT_TIME;     // しばらく当たらない
    }
  }
  enemies = enemies.filter((enemy) => enemy.alive);   // 生きている敵だけを残す
}

// ④ 描く：配列の敵を1体ずつ取り出して描く
function drawEnemies() {
  ctx.fillStyle = "#ff6b6b";
  for (const enemy of enemies) {
    if (enemy.type === "hard" && enemy.hp === 1) {
      ctx.fillStyle = "#fffb00";  // 1回踏まれた後の色
    } else {
      ctx.fillStyle = "#ff6b6b";  // 通常の色
    }
    ctx.fillRect(enemy.x, enemy.y, enemy.w, enemy.h);
  }
  ctx.fillStyle = "#e8eeff";
  ctx.fillText("敵 = " + enemies.length, 10, 40);
}