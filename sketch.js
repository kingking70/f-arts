const ASCII_CHARS = ' .,:;+*%#@';
const CELL_W = 8;
const CELL_H = 13;

let vid;
let pg;
let started = false;

function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont('monospace');
  noStroke();

  vid = createVideo('IMG_9987.MOV');
  vid.hide();
  vid.volume(0);
  vid.loop();
  vid.pause(); // wait for user click
}

function mousePressed() {
  if (!started) {
    vid.play();
    started = true;
  }
}

function draw() {
  background(0);

  if (!started || vid.width === 0) {
    // waiting screen
    fill(255);
    textSize(18);
    textAlign(CENTER, CENTER);
    text('click to play', width / 2, height / 2);
    textAlign(LEFT, TOP);
    return;
  }

  let vAspect = vid.width / vid.height;
  let drawW, drawH;
  if (width / height < vAspect) {
    drawW = width;
    drawH = width / vAspect;
  } else {
    drawH = height;
    drawW = height * vAspect;
  }

  let ox = (width - drawW) / 2;
  let oy = (height - drawH) / 2;

  let cols = floor(drawW / CELL_W);
  let rows = floor(drawH / CELL_H);

  if (!pg || pg.width !== cols || pg.height !== rows) {
    if (pg) pg.remove();
    pg = createGraphics(cols, rows);
    pg.noSmooth();
  }

  pg.image(vid, 0, 0, cols, rows);
  pg.loadPixels();

  textSize(CELL_W);
  textAlign(LEFT, TOP);

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      let idx = (row * cols + col) * 4;
      let bright = (pg.pixels[idx] * 0.299 + pg.pixels[idx + 1] * 0.587 + pg.pixels[idx + 2] * 0.114) / 255;
      let ci = floor(bright * (ASCII_CHARS.length - 1));

      fill(bright * 255);
      text(ASCII_CHARS[ci], ox + col * CELL_W, oy + row * CELL_H);
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
