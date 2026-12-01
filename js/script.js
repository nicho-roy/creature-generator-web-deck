/**
 * Creature Generator
 * Name: Nicholas Roy, Alejandro Bernabe
 *
 */
"use strict";

let slots = [];
let slotCount = 6;

// Image arrays
let dietImages = [];
let lifestyleImages = [];
let physicalTraitImages = [];
let habitatImages = [];
let skinTypeImages = [];
let skinPatternImages = [];

// Names displayed on the cards.
// The order must match the numbered image files.

// Diet: diet1.png, diet2.png, etc.
let dietNames = [
  "Diet name 1",
  "Diet name 2",
];

// Lifestyle: lifestyle1.png, lifestyle2.png, etc.
let lifestyleNames = [
  "Lifestyle name 1",
  "Lifestyle name 2"
];

// Physical trait: physical-trait1.png, physical-trait2.png, etc.
let physicalTraitNames = [
  "Physical trait name 1",
  "Physical trait name 2",
];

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

let machineX = 80;
let machineY = 130;

let slotWidth = 150;
let slotHeight = 230;
let slotSpacing = 25;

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
  // Load diet images
  for (let i = 1; i <= dietNames.length; i++) {
    let loadedImage = await loadImage(
      "../assets/images/diet/diet" + i + ".png"
    );

    dietImages.push({
      image: loadedImage,
      name: dietNames[i - 1]
    });
  }

  // Load lifestyle images
  for (let i = 1; i <= lifestyleNames.length; i++) {
    let loadedImage = await loadImage(
      "../assets/images/lifestyle/lifestyle" + i + ".png"
    );

    lifestyleImages.push({
      image: loadedImage,
      name: lifestyleNames[i - 1]
    });
  }

  // Load physical trait images
  for (let i = 1; i <= physicalTraitNames.length; i++) {
    let loadedImage = await loadImage(
      "../assets/images/physical-trait/physical-trait" + i + ".png"
    );

    physicalTraitImages.push({
      image: loadedImage,
      name: physicalTraitNames[i - 1]
    });
  }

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
      "../assets/images/skin-type/skin-type" + i + ".png"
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
  noSmooth();

  // Assign an image category to each slot.
  let slotCategories = [
    dietImages,
    lifestyleImages,
    physicalTraitImages,
    habitatImages,
    skinTypeImages,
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

  push();
  translate(50, 0);

  drawMachine();
  drawSlots();
  drawLever();

  pop();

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
 * Draws the main slot machine cabinet.
 */
function drawMachine() {

  // Machine feet (drawn behind the cabinet)
  noStroke();
  fill("#17101F");

  rect(100, 625, 150, 45, 8);
  rect(1010, 625, 150, 45, 8);

  // Cabinet shadow
  fill("#120D19");

  rect(
    40,
    40,
    1200,
    610,
    35
  );

  // Main cabinet body
  fill("#4B175E");
  stroke("#F5C85B");
  strokeWeight(9);

  rect(
    25,
    25,
    1200,
    620,
    35
  );

  // Inner cabinet body
  fill("#281238");
  stroke("#E85A9C");
  strokeWeight(5);

  rect(
    45,
    45,
    1160,
    580,
    25
  );

  // Raised left side of the cabinet
  fill("#76246F");
  stroke("#F5C85B");
  strokeWeight(4);

  rect(
    48,
    155,
    32,
    280,
    10
  );

  // Raised right side of the cabinet
  rect(
    1135,
    155,
    55,
    280,
    10
  );

  // Decorative side panel details
  stroke("#F8D477");
  strokeWeight(3);

  line(58, 180, 58, 405);
  line(1178, 180, 1178, 405);

  // Top marquee outer frame
  fill("#8B276F");
  stroke("#F8D477");
  strokeWeight(6);

  rect(
    65,
    55,
    1130,
    95,
    22
  );

  // Top marquee inner frame
  fill("#521B5B");
  stroke("#E85A9C");
  strokeWeight(4);

  rect(
    78,
    65,
    1105,
    75,
    16
  );

  // Machine title
  fill("#FFE18A");
  noStroke();

  textAlign(CENTER, CENTER);
  textSize(32);
  textStyle(BOLD);

  text(
    "CREATURE GENERATOR",
    600,
    103
  );

  textStyle(NORMAL);

  // Decorative flowers
  drawHibiscus(100, 103, 35);
  drawHibiscus(1100, 103, 35);

  // Marquee lights
  for (let i = 0; i < 16; i++) {

    let lightX = 100 + i * 67;

    fill("#FFD66B");
    stroke("#F5A6C7");
    strokeWeight(2);

    circle(
      lightX,
      52,
      12
    );

    circle(
      lightX,
      153,
      12
    );
  }

  // Decorative lights on the sides
  for (let i = 0; i < 5; i++) {

    fill("#FFD66B");
    stroke("#F5A6C7");
    strokeWeight(2);

    circle(64, 195 + i * 48, 10);
    circle(1163, 195 + i * 48, 10);
  }

  // Lower control panel outer frame
  fill("#76246F");
  stroke("#F5C85B");
  strokeWeight(5);

  rect(
    65,
    440,
    1070,
    145,
    20
  );

  // Inner control panel
  fill("#351642");
  stroke("#E85A9C");
  strokeWeight(4);

  rect(
    80,
    455,
    1040,
    115,
    14
  );

  // Control panel label
  fill("#FFE18A");
  noStroke();

  textAlign(CENTER, CENTER);
  textSize(20);
  textStyle(BOLD);

  text(
    "GOOD LUCK!",
    600,
    480
  );

  textStyle(NORMAL);

  // Decorative speaker grilles
  drawSpeakerGrille(150, 520);
  drawSpeakerGrille(950, 520);

  // Three illuminated buttons
  for (let i = 0; i < 3; i++) {

    let buttonX = 525 + i * 75;

    // Button outer frame
    fill("#F5C85B");
    stroke("#FFDFA0");
    strokeWeight(4);

    circle(
      buttonX,
      535,
      42
    );

    // Button center
    fill("#F04F75");
    noStroke();

    circle(
      buttonX,
      535,
      29
    );

    // Button highlight
    fill("#FF9CB5");

    circle(
      buttonX - 6,
      529,
      9
    );
  }

  // Coin slot panel
  fill("#76246F");
  stroke("#F5C85B");
  strokeWeight(3);

  rect(
    1025,
    495,
    75,
    65,
    8
  );

  // Coin slot
  fill("#17101F");
  stroke("#F5C85B");
  strokeWeight(3);

  rect(
    1035,
    510,
    55,
    14,
    6
  );

  fill("#FFE18A");
  noStroke();

  textAlign(CENTER, CENTER);
  textSize(12);

  text(
    "COIN",
    1062,
    540
  );

  // Bottom decorative strip
  fill("#8B276F");
  stroke("#F5C85B");
  strokeWeight(4);

  rect(
    65,
    595,
    1070,
    25,
    8
  );

  drawHibiscus(90, 607, 18);
  drawHibiscus(1110, 607, 18);

  // Decorative cabinet bolts
  fill("#FFE18A");
  noStroke();

  circle(58, 65, 9);
  circle(1192, 65, 9);
  circle(58, 605, 9);
  circle(1192, 605, 9);
}

/**
 * Draws decorative speaker grilles.
 */
function drawSpeakerGrille(x, y) {

  // Speaker outer frame
  fill("#76246F");
  stroke("#F5C85B");
  strokeWeight(3);

  rect(
    x - 8,
    y - 20,
    70,
    45,
    8
  );

  // Speaker lines
  stroke("#F5C85B");
  strokeWeight(4);

  for (let i = 0; i < 5; i++) {

    line(
      x + i * 12,
      y - 12,
      x + i * 12,
      y + 17
    );
  }
}

/**
 * Draws a decorative hibiscus flower.
 */
function drawHibiscus(x, y, size) {

  push();

  translate(x, y);

  noStroke();

  fill("#F04F75");

  for (let i = 0; i < 5; i++) {

    let angle = TWO_PI / 5 * i;

    let petalX = cos(angle) * size * 0.35;
    let petalY = sin(angle) * size * 0.35;

    ellipse(
      petalX,
      petalY,
      size * 0.55,
      size * 0.8
    );
  }

  // Flower center
  fill("#FFD66B");
  circle(0, 0, size * 0.3);

  pop();
}

/**
 * Draws the six slots and their selected cards.
 */
function drawSlots() {

  for (let i = 0; i < slots.length; i++) {

    let x = machineX + i * (slotWidth + slotSpacing);
    let y = machineY + 35;

    // Outer slot frame
    fill("#671C70");
    stroke("#F5C85B");
    strokeWeight(4);

    rect(
      x,
      y,
      slotWidth,
      slotHeight,
      12
    );

    // Inner card window
    fill("#FFF0E0");
    stroke("#E85A9C");
    strokeWeight(3);

    rect(
      x + 8,
      y + 8,
      slotWidth - 16,
      slotHeight - 16,
      8
    );

    // Slot number
    fill("#6B235F");
    noStroke();

    textAlign(CENTER, CENTER);
    textSize(16);
    textStyle(BOLD);

    text(
      "SLOT " + (i + 1),
      x + slotWidth / 2,
      y + 22
    );

    textStyle(NORMAL);

    // Selected card
    let selectedCard = slots[i].card;
    let cardImage = selectedCard.image;

    // Display cards at 100 x 140 while preserving proportions
    let cardWidth = 100;
    let cardHeight = 140;

    let imageScale = min(
      cardWidth / cardImage.width,
      cardHeight / cardImage.height
    );

    let imageWidth = cardImage.width * imageScale;
    let imageHeight = cardImage.height * imageScale;

    image(
      cardImage,
      x + (slotWidth - imageWidth) / 2,
      y + 40 + (140 - imageHeight) / 2,
      imageWidth,
      imageHeight
    );

    // Card name
    fill("#421B49");
    noStroke();

    textAlign(CENTER, CENTER);
    textSize(14);
    textStyle(BOLD);

    text(
      selectedCard.name,
      x + 10,
      y + 190,
      slotWidth - 20,
      25
    );

    textStyle(NORMAL);
  }
}


/**
 * Draws the lever assembly on the side of the machine.
 */
function drawLever() {

  // Lever mounting panel
  fill("#521B5B");
  stroke("#F5C85B");
  strokeWeight(5);

  rect(
    1155,
    185,
    80,
    245,
    15
  );

  // Decorative mounting bolts
  fill("#FFE18A");
  noStroke();

  circle(1168, 198, 9);
  circle(1222, 198, 9);
  circle(1168, 417, 9);
  circle(1222, 417, 9);

  // Fixed metal base
  fill("#777783");
  stroke("#F5C85B");
  strokeWeight(4);

  rect(
    leverX - 32,
    350,
    64,
    45,
    12
  );

  // Metal base highlight
  noStroke();
  fill("#D8D8E0");

  rect(
    leverX - 23,
    355,
    46,
    8,
    4
  );

  // Metal lever stick
  stroke("#D8D8D8");
  strokeWeight(16);

  line(
    leverX,
    370,
    leverX,
    leverY
  );

  // Metal lever highlight
  stroke("#FFFFFF");
  strokeWeight(4);

  line(
    leverX - 4,
    370,
    leverX - 4,
    leverY
  );

  // Red lever handle
  fill("#C91E48");
  stroke("#72152D");
  strokeWeight(5);

  circle(
    leverX,
    leverY,
    70
  );

  // Handle inner highlight
  noStroke();
  fill("#F04F75");

  circle(
    leverX - 8,
    leverY - 8,
    49
  );

  fill("#FF9CB5");

  circle(
    leverX - 15,
    leverY - 15,
    18
  );

  // Instructions
  fill("#FFE18A");
  noStroke();

  textAlign(CENTER, CENTER);
  textSize(18);
  textStyle(BOLD);

  text(
    "PULL",
    leverX,
    420
  );

  textStyle(NORMAL);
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
    mouseX - 50,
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