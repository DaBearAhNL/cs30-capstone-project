// Capstone Project
// Newell Devera
// START DATE : 11/25/2026
//
async function setup() {
  createCanvas(windowWidth, windowHeight);
  playerSettings = { x : width/2, y : height/2};
  player = new Player(playerSettings);

}

function draw() {
  background(220);

  detectNewKeyPressed(key);
  keyStateBooleans();
  console.log(key, keys);

  player.move();
  player.display();
}
