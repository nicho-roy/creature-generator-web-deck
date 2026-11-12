/**
 * Creature Generator
 * Nicholas Roy, Alejandro Bernabe (spelling?)
 * 
 */
"use strict";

const CANVAS = {
    x: 1920,
    y: 1080
}

let database;




async function initDatabase() {
    const { app } = await import('./firebase.js');
    console.log("app2", app);
}

async function setup() {
    createCanvas(CANVAS.x, CANVAS.y);
    angleMode(DEGREES);

    await initDatabase();
    
}


function draw() {
    background(240);

    drawAll();
}


//GRAPHICS
function drawAll() {
    drawText()
}

function drawText() {
    push();
    textSize(30);
    fill("black");
    let start = 50;
    text("Capture rats by placing them in the bubble", 50, 50);

    pop();
}


