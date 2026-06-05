const canvas = document.getElementById( 'game' );
const ctx = canvas.getContext( '2d' );

const W = canvas.width;
const H = canvas.height;

// --- Rejilla ---
const COLS = 10;
const ROWS = 6;
const BLOCK_W = 72;
const BLOCK_H = 36;
const GAP = 4;
const GRID_TOP = 60;
const GRID_LEFT = ( W - ( COLS * BLOCK_W + ( COLS - 1 ) * GAP ) ) / 2;

// 6 colores, uno por fila (claves de SPRITES.blocks)
const colorByRow = [ 'red', 'hotpink', 'yellow', 'green', 'cyan', 'magenta' ];

// --- Estado global ---
const game = {
  state: 'ready',   // 'ready' | 'playing' | 'won' | 'lost'
  score: 0,
  lives: 3,
};

// --- Paddle ---
const paddle = {
  x: ( W - 162 ) / 2,
  y: H - 40,
  w: 162,
  h: 14,
  speed: 7,
};

// --- Bola ---
const ball = {
  x: paddle.x + paddle.w / 2 - 8,
  y: paddle.y - 16,
  w: 16,
  h: 16,
  vx: 0,
  vy: 0,
  stuck: true,
};

// --- Bloques ---
let blocks = [];

function buildBlocks() {
  blocks = [];
  for ( let row = 0; row < ROWS; row++ ) {
    for ( let col = 0; col < COLS; col++ ) {
      blocks.push( {
        x: GRID_LEFT + col * ( BLOCK_W + GAP ),
        y: GRID_TOP + row * ( BLOCK_H + GAP ),
        w: BLOCK_W,
        h: BLOCK_H,
        color: colorByRow[ row ],
        alive: true,
      } );
    }
  }
}

function update() {
  // sin movimiento todavía (pasos posteriores)
}

function draw() {
  ctx.fillStyle = '#000';
  ctx.fillRect( 0, 0, W, H );

  for ( const b of blocks ) {
    if ( !b.alive ) continue;
    drawSprite( ctx, 'block_' + b.color, b.x, b.y, b.w, b.h );
  }

  drawSprite( ctx, 'paddle', paddle.x, paddle.y, paddle.w, paddle.h );
  drawSprite( ctx, 'ball', ball.x, ball.y, ball.w, ball.h );
}

function loop() {
  update();
  draw();
  requestAnimationFrame( loop );
}

buildBlocks();

loadSpritesheet( () => {
  loop();
} );
