/**
 * Creature Generator
 * Name: Nicholas Roy, Alejandro Bernabe
 *
 */

let slots = [];
let slotCount = 6;

let machineX = 150;
let machineY = 150;

let slotWidth = 150;
let slotHeight = 180;
let slotSpacing = 20;

let leverX = 1200;
let leverY = 250;

// Lever interaction
let originalLeverY = 250;
let maxLeverY = 350;

let leverDragging = false;
let leverReturning = false;

// Machine animation
let spinning = false;
let spinTimer = 0;
let spinDuration = 60;

/**
 * Setup
 */
function setup() {
  createCanvas(1400, 700);

  // Create the six slots
  for (let i = 0; i < slotCount; i++) {
    slots.push({
      value: i + 1,
      spinning: false
    });
  }
}

/**
 * Draw
 */
function draw() {
  background(30);

  drawMachine();
  drawSlots();
  drawLever();

  updateLever();

  // Handle the spinning animation
  if (spinning) {
    spinTimer--;

    // Change the displayed result while spinning
    for (let i = 0; i < slots.length; i++) {
      slots[i].value = floor(random(1, 7));
    }

    // Stop spinning
    if (spinTimer <= 0) {
      spinning = false;

      // Choose the final random result
      for (let i = 0; i < slots.length; i++) {
        slots[i].value = floor(random(1, 7));
      }
    }
  }
}

/**
 * Draws the main machine.
 */
function drawMachine() {
  // Machine body
  fill(80);
  stroke(255);
  strokeWeight(4);

  rect(
    machineX - 30,
    machineY - 30,
    6 * slotWidth + 5 * slotSpacing + 60,
    slotHeight + 60,
    20
  );

  // Title
  fill(255);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(32);

  text(
    "CREATURE GENERATOR",
    machineX + 3 * (slotWidth + slotSpacing),
    machineY - 5
  );
}

/**
 * Draws the six slots.
 */
function drawSlots() {
  for (let i = 0; i < slots.length; i++) {

    let x = machineX + i * (slotWidth + slotSpacing);
    let y = machineY + 30;

    // Slot background
    fill(245);
    stroke(20);
    strokeWeight(4);

    rect(
      x,
      y,
      slotWidth,
      slotHeight,
      10
    );

    // Placeholder result
    fill(20);
    noStroke();

    textAlign(CENTER, CENTER);
    textSize(60);

    text(
      slots[i].value,
      x + slotWidth / 2,
      y + slotHeight / 2
    );

    // Slot number
    textSize(18);

    text(
      "SLOT " + (i + 1),
      x + slotWidth / 2,
      y + 20
    );
  }
}

/**
 * Draws the lever.
 */
function drawLever() {
  // Fixed metal base
  fill(50);
  stroke(255);
  strokeWeight(4);

  rect(
    leverX - 30,
    350,
    60,
    40,
    10
  );

  // Metal lever stick
  stroke(200);
  strokeWeight(12);

  line(
    leverX,
    370,
    leverX,
    leverY
  );

  // Red lever handle
  fill(200, 50, 50);
  stroke(120, 20, 20);
  strokeWeight(4);

  circle(
    leverX,
    leverY,
    60
  );

  // Instructions
  fill(255);
  noStroke();

  textAlign(CENTER);
  textSize(20);

  text(
    "PULL",
    leverX,
    420
  );
}


/**
 * Moves the lever back to its original position.
 */
function updateLever() {

  if (leverReturning) {

    leverY = lerp(
      leverY,
      originalLeverY,
      0.15
    );

    if (abs(leverY - originalLeverY) < 1) {
      leverY = originalLeverY;
      leverReturning = false;
    }
  }
}

/**
 * Detects when the user grabs the lever.
 */
function mousePressed() {

  let distanceFromLever = dist(
    mouseX,
    mouseY,
    leverX,
    leverY
  );

  if (
    distanceFromLever < 40 &&
    !spinning &&
    !leverReturning
  ) {
    leverDragging = true;
  }
}

/**
 * Moves the lever while dragging.
 */
function mouseDragged() {

  if (leverDragging) {

    leverY = constrain(
      mouseY,
      originalLeverY,
      maxLeverY
    );
  }
}

/**
 * Releases the lever and starts the machine.
 */
function mouseReleased() {

  if (leverDragging) {

    leverDragging = false;
    leverReturning = true;

    startMachine();
  }
}

/**
 * Starts the machine.
 */
function startMachine() {

  spinning = true;

  spinTimer = spinDuration;
}