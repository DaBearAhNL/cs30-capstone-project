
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
  }
}

class Player extends Entities {
  constructor() {
    super(playerSettings);
  }

  move() {
    this.dx = (keysBeingPressed.d ? this.walkspeed : 0) - (keysBeingPressed.a ? this.walkspeed : 0);
    this.dy = (keysBeingPressed.s ? this.walkspeed : 0) - (keysBeingPressed.w ? this.walkspeed : 0);
  }

  moveMain() {
    this.x += this.dx;
    this.y += this.dy;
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
    else if (this.y > height) {
      this.y = height;
    }
  }

  display() {
    rect(this.x, this.y, this.size);
  }

  update() {
    this.move();
    this.moveMain();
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
  } ;
  
  player = new Player(playerSettings);
}

