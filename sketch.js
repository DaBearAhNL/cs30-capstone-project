// Capstone Project
// Newell Devera
// START DATE : 11/25/2026
//

let player;
let playerSettings = {
  x : 0,
  y : 0,
  dx : 0,
  dy : 0,
  walkspeed : 10,
  size : 50,
} ;

let inventory;

let keys = {
  'w': false,
  'a' : false,
  's' : false,
  'd' : false,
} ;

let keyRecorder = [];


class Weapons {
  constructor() {

  }
}

class Entities {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.dx = 0;
    this.dy = 0;
    this.size = 0;
    
  }
}

class Player extends Entities {
  constructor(settings) {
    super();
    this.x = settings.x;
    this.y = settings.y;
    this.dx = settings.dx;
    this.dy = settings.dy;
    this.walkspeed = settings.walkspeed;
    this.size = settings.size;
  }

  move() {
    this.dx = (keys.d ? 5 : 0) - (keys.a ? 5 : 0);
    this.dy = (keys.s ? 5 : 0) - (keys.w ? 5 : 0);

    this.x += this.dx;
    this.y += this.dy;
  }

  display() {
    rect(this.x, this.y, 50, 50);
  }
}





async function setup() {
  createCanvas(windowWidth, windowHeight);

  playerSettings = { x : width/2, y : height/2};
  player = new Player(playerSettings);
}

function draw() {
  background(220);
  keyStateBooleans();

  player.move();
  player.display();

  console.log(keys);
}




function keyStateBooleans() { // 2 and a half work periods and this is the code i just needed, omfg bruh
  for (k in keys) {
    keys[k] = false;
    if (keyIsDown(k)) {
      keys[k] = true;
    }
  }
}