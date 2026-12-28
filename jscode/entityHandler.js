// basis for velocity https://editor.p5js.org/7021835/sketches/hYwzTPrAb

const GRAVITY = 1.5;
const DELTATIME = 1.67;
const AIR_RESIST = 0.75;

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
    // this.facedir = settings.facedir;
    // this.dirValue = 1;

    this.mass = 5;
    
  }
}

class Player extends Entities {
  constructor() {
    super(playerSettings);
  }

  // defaultMovement() {
  //   if (keyIsDown('a')) {
  //     this.dx = -this.walkspeed;
  //     this.facedir = -this.dirValue;
  //   }
  //   else if (keyIsDown('d')) {
  //     this.dx = this.walkspeed;
  //     this.facedir = this.dirValue;
  //   }
  //   else {
  //     this.dx = 0;
  //   }

  //   if (!keysBeingPressed[' '] && keyIsDown(' ')) {
  //     let jumpPower = 20;
  //     this.dy = 0;
  //     this.dy -= jumpPower;
  //   }

  //   else if(!keysBeingPressed['Shift'] && keyIsDown('Shift')) {
  //     this.dx += 100 * this.facedir;
      
  //   }
  // }

  testingAgain() {
    if (keyIsDown('d')) {
      this.velocityTest(5, 0);
    }
    else if (keyIsDown('a')) {
      this.velocityTest(5, 3.14);
    }

    
  }

  velocityTest(thrust, thetaDir) {
    let accelX = thrust*cos(thetaDir)/this.mass;
    let deltaVx = accelX*DELTATIME;
    this.dx += deltaVx;
  }

  dragFunction() {
    if (Math.abs(this.dx) > 0.15) {
      this.dx *= AIR_RESIST;
    }
    else if (Math.abs(this.dx) <= 0.15) {
      this.dx = 0;
    }
  }

  border() {
  if (this.x < 0) {
    this.x = 0;
  }
  else if (this.x + this.size > width) {
    this.x = width - this.size;
  }

  if (this.y < 0) {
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
    this.testingAgain();
    this.addVelocities();
    this.dragFunction();
    this.border();
    this.display();
    console.log(this.x);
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

