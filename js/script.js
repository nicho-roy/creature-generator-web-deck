/**
 * Creature Generator
 * Name: Nicholas Roy, Alejandro Bernabe
 *
 */
"use strict";

let slots = [];
let slotCount = 6;

// Image arrays
let habitatImages = [];
let skinTypeImages = [];
let skinPatternImages = [];

// Names displayed on the cards.
// The order must match the numbered image files.

// Habitat: habitat1.png, habitat2.png, etc.
let habitatNames = [
  "Habitat name 1",
  "Habitat name 2",
  "Habitat name 3",
  "Habitat name 4",
  "Habitat name 5",
  "Habitat name 6",
  "Habitat name 7",
  "Habitat name 8"
];

// Skin texture: skin-texture1.png, skin-texture2.png
let skinTypeNames = [
  "Skin type name 1",
  "Skin type name 2"
];

// Skin pattern: skin-pattern1.png, skin-pattern2.png
let skinPatternNames = [
  "Skin pattern name 1",
  "Skin pattern name 2"
];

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
 * Preloads the creature images.
 * Each image is stored together with its display name.
 */
async function preload() {

  // Load habitat images
  for (let i = 1; i <= habitatNames.length; i++) {
    let loadedImage = await loadImage(
      "../assets/images/habitat/habitat" + i + ".png"
    );

    habitatImages.push({
      image: loadedImage,
      name: habitatNames[i - 1]
    });
  }

  // Load skin type images
  for (let i = 1; i <= skinTypeNames.length; i++) {
    let loadedImage = await loadImage(
      "../assets/images/skin-texture/skin-texture" + i + ".png"
    );

    skinTypeImages.push({
      image: loadedImage,
      name: skinTypeNames[i - 1]
    });
  }

  // Load skin pattern images
  for (let i = 1; i <= skinPatternNames.length; i++) {
    let loadedImage = await loadImage(
      "../assets/images/skin-pattern/skin-pattern" + i + ".png"
    );

    skinPatternImages.push({
      image: loadedImage,
      name: skinPatternNames[i - 1]
    });
  }
}

/**
 * Setup
 */
async function setup() {
  await preload();

  createCanvas(1400, 700);

  // Assign an image category to each slot.
  // Two slots for each category.
  let slotCategories = [
    habitatImages,
    habitatImages,
    skinTypeImages,
    skinTypeImages,
    skinPatternImages,
    skinPatternImages
  ];

  // Create the six slots
  for (let i = 0; i < slotCount; i++) {
    slots.push({
      cards: slotCategories[i],
      card: random(slotCategories[i])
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

    // Change the displayed card while spinning
    for (let i = 0; i < slots.length; i++) {
      slots[i].card = random(slots[i].cards);
    }

    // Stop spinning
    if (spinTimer <= 0) {
      spinning = false;

      // Choose the final random card
      for (let i = 0; i < slots.length; i++) {
        slots[i].card = random(slots[i].cards);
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
 * Draws the six slots and their selected cards.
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

    // Slot number
    fill(20);
    noStroke();

    textAlign(CENTER, CENTER);
    textSize(18);

    text(
      "SLOT " + (i + 1),
      x + slotWidth / 2,
      y + 20
    );

    // Draw the selected card image
    let selectedCard = slots[i].card;
    let cardImage = selectedCard.image;

    // Calculate image dimensions to fit inside the slot
    let imageScale = min(
      (slotWidth - 20) / cardImage.width,
      105 / cardImage.height
    );

    let imageWidth = cardImage.width * imageScale;
    let imageHeight = cardImage.height * imageScale;

    image(
      cardImage,
      x + (slotWidth - imageWidth) / 2,
      y + 35 + (105 - imageHeight) / 2,
      imageWidth,
      imageHeight
    );

    // Display the card name
    fill(20);
    noStroke();

    textAlign(CENTER, CENTER);
    textSize(14);

    text(
      selectedCard.name,
      x + 8,
      y + 145,
      slotWidth - 16,
      30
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