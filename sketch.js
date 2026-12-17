let r1 = 150; // Length of first arm
let r2 = 150; // Length of second arm
let m1 = 15;  // Mass of first bob
let m2 = 15;  // Mass of second bob
let a1 = 1.5; // Initial angle 1 (radians)
let a2 = 1.5; // Initial angle 2 (radians)
let a1_v = 0; // Angular velocity 1
let a2_v = 0; // Angular velocity 2
let g = 1;    // Gravity

let px2 = -1;
let py2 = -1;
let cx, cy;
let buffer;

function setup() {
  createCanvas(windowWidth, windowHeight);
  cx = width / 2;
  cy = 200;
  buffer = createGraphics(width, height);
  buffer.background(250);
}

function draw() {
  background(250);
  image(buffer, 0, 0);

  // --- PHYSICS CALCULATIONS ---
  // Formula for Double Pendulum Angular Acceleration
  let num1 = -g * (2 * m1 + m2) * sin(a1);
  let num2 = -m2 * g * sin(a1 - 2 * a2);
  let num3 = -2 * sin(a1 - a2) * m2;
  let num4 = a2_v * a2_v * r2 + a1_v * a1_v * r1 * cos(a1 - a2);
  let den = r1 * (2 * m1 + m2 - m2 * cos(2 * a1 - 2 * a2));
  let a1_a = (num1 + num2 + num3 * num4) / den;

  num1 = 2 * sin(a1 - a2);
  num2 = (a1_v * a1_v * r1 * (m1 + m2));
  num3 = g * (m1 + m2) * cos(a1);
  num4 = a2_v * a2_v * r2 * m2 * cos(a1 - a2);
  den = r2 * (2 * m1 + m2 - m2 * cos(2 * a1 - 2 * a2));
  let a2_a = (num1 * (num2 + num3 + num4)) / den;

  // Update velocity and angles
  a1_v += a1_a;
  a2_v += a2_a;
  a1 += a1_v;
  a2 += a2_v;

  // Optional: Add a tiny bit of damping to prevent "explosion"
  // a1_v *= 0.999;
  // a2_v *= 0.999;

  // --- RENDERING ---
  let x1 = r1 * sin(a1);
  let y1 = r1 * cos(a1);
  let x2 = x1 + r2 * sin(a2);
  let y2 = y1 + r2 * cos(a2);

  push();
  translate(cx, cy);
  stroke(0);
  strokeWeight(2);

  // Draw Arm 1
  line(0, 0, x1, y1);
  fill(0);
  ellipse(x1, y1, m1, m1);

  // Draw Arm 2
  line(x1, y1, x2, y2);
  ellipse(x2, y2, m2, m2);
  pop();

  // Draw Trace onto the buffer
  if (frameCount > 1) {
    buffer.stroke(0, 50); // Faint trail
    buffer.strokeWeight(1);
    if (px2 != -1) {
      buffer.line(px2, py2, x2 + cx, y2 + cy);
    }
  }

  px2 = x2 + cx;
  py2 = y2 + cy;
}