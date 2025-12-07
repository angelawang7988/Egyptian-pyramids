// Version 2 — Glass panes with mouse fade (T.jpg) — NO STROKES
let img2;
let srcImg2;
let panes = [];

function preload() {
  img2 = loadImage('T.jpg');
}

function setup() {
  img2.resize(600, 0);
  createCanvas(img2.width, img2.height);
  imageMode(CORNER);

  makeSourceImage2();
  makePanes2();
  // still interactive
}

function makeSourceImage2() {
  srcImg2 = createGraphics(img2.width, img2.height);
  let parts = 4;
  let partW = img2.width / parts;
  let slices = [];
  for (let i = 0; i < parts; i++) {
    let sx = i * partW;
    slices.push(img2.get(sx, 0, partW, img2.height));
  }
  let x = 0;
  while (x < srcImg2.width) {
    let s = random(slices);
    let targetW = random(partW * 0.5, partW * 1.2);
    if (x + targetW > srcImg2.width) targetW = srcImg2.width - x;
    srcImg2.image(s, x, 0, targetW, srcImg2.height);
    x += targetW;
  }
}

function makePanes2() {
  panes = [];
  let minW = 10, maxW = 40, minH = 30, maxH = 120;
  let wanderX = 20, wanderY = 80;
  let x = 0;
  while (x < width) {
    let w = random(minW, maxW);
    if (x + w > width) w = width - x;
    let colNorm = x / width;
    let waveAmp = random(20, 50);
    let waveFreq = random(0.8, 1.8);
    let wavePhase = random(TWO_PI);
    let y = 0;
    while (y < height) {
      let h = random(minH, maxH);
      if (y + h > height) h = height - y;
      let srcW = w * random(0.6, 1.4);
      let srcH = h * random(0.8, 1.8);
      srcW = constrain(srcW, 5, srcImg2.width);
      srcH = constrain(srcH, 5, srcImg2.height);
      let sx = constrain(x + random(-wanderX, wanderX), 0, srcImg2.width - srcW);
      let baseSy = y + random(-wanderY, wanderY);
      let wave = sin(colNorm * waveFreq * TWO_PI + wavePhase) * waveAmp;
      let sy = constrain(baseSy + wave, 0, srcImg2.height - srcH);
      let piece = srcImg2.get(sx, sy, srcW, srcH);
      if (random() < 0.55) piece.filter(BLUR, random(0.6, 2.8));
      panes.push({ x, y, w, h, piece });
      y += h;
    }
    x += w;
  }
}

function draw() {
  background(220);

  let amt = constrain(1 - mouseX / width + 0.12, 0, 1);

  // distorted layer
  push();
  tint(255, 255 * amt);
  noStroke();   // <<< REMOVED STROKES
  for (let p of panes) {
    image(p.piece, p.x, p.y, p.w, p.h);
  }
  pop();

  // original fades in
  push();
  tint(255, 255 * (1 - amt));
  image(img2, 0, 0);
  pop();
}

// optional: regenerate panes on resize
function windowResized() {
  img2.resize(600, 0);
  resizeCanvas(img2.width, img2.height);
  makeSourceImage2();
  makePanes2();
}
