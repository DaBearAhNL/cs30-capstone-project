// Capstone Project
// Newell Devera
// START DATE : 11/25/2026
//
async function setup() {
  createCanvas(windowWidth, windowHeight);
  initiateEntities();
  

}

function draw() {
  background(220);

  detectNewKeyPressed();
  keyStateBooleans();
  
  player.update();
  console.log(playerSettings.dx);
}
