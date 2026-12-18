// basis for velocity https://editor.p5js.org/7021835/sketches/hYwzTPrAb

const GRAVITY = 1.5;
const DELTATIME = 1.67;

let player;
let playerSettings;

let dummy;
let dummySettings;


class Entities {
  constructor(settings) {
    this.x = settings.x;
    this.y = settings.y;
    this.dx = settings.dx;
    this.dy = settings.dy;
    this.size = settings.size;
    this.walkspeed = settings.walkspeed;
    this.facedir = settings.facedir;
    this.dirValue = 1;

    this.mass = 0;
    this.drag = 0;
  }
}

class Player extends Entities {
  constructor() {
    super(playerSettings);
  }

  defaultMovement() {
    if (keyIsDown('a')) {
      this.dx = -this.walkspeed;
      this.facedir = -this.dirValue;
    }
    else if (keyIsDown('d')) {
      this.dx = this.walkspeed;
      this.facedir = this.dirValue;
    }
    else {
      this.dx = 0;
    }

    if (!keysBeingPressed[' '] && keyIsDown(' ')) {
      let jumpPower = 20;
      this.dy = 0;
      this.dy -= jumpPower;
    }

    else if(!keysBeingPressed['Shift'] && keyIsDown('Shift')) {
      this.dx += 100 * this.facedir;
      
    }
  }

  velocityTest() {
    let forceApplied = 10;
    let theta = 0;
    let accelX, accelY, deltaVx, deltaVy;
  }

  border() {
    if (this.x < 0) {
      this.x = 0;
    }
    else if (this.x > width) {
      this.x = width;
    }
    else if (this.y < 0) {
      this.y = 0;
    }
    else if (this.y + this.size > height) {
      this.y = height - this.size;
    }
  }

  gravity() {
    let addGrav = this.y + this.size < height ? GRAVITY : 0;
    this.dy += addGrav;
    
  }

  display() {
    rect(this.x, this.y, this.size);
  }

  addVelocities() {
    this.x += this.dx;
    this.y += this.dy;
  }

  update() {
    this.gravity();
    this.defaultMovement();
    this.addVelocities();
    this.border();
    this.display();
  }

}
class Dummy extends Entities {
  constructor() {
    super();
  }
}

function initiateEntities() {
  playerSettings = {
    x : width/2,
    y : height/2,
    dx : 0,
    dy : 0,
    walkspeed : 5,
    size : 50,
    facedir : 1
  } ;
  
  player = new Player(playerSettings);
}

