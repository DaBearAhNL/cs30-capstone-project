// Capstone Project
// Newell Devera
// START DATE : 11/25/2026 <-- its 12/18/2026 and i barely made progress, thats disappointing

async function setup() {
  createCanvas(windowWidth, windowHeight);
  initiateEntities();
}

function draw() {
  background(220);
  

  player.update();

  keyStateBooleans();
  detectNewKeyPressed();
  console.log(keysBeingPressed);
}
