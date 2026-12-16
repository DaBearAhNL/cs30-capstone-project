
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
    if (keyIsDown('a')) {
      this.dx = -this.walkspeed;
    }
    else if (keyIsDown('d')) {
      this.dx = this.walkspeed;
    }
    else if (keyIsDown('s')) {
      this.dy = this.walkspeed;
    }
    else if (keyIsDown('w')) {
      this.dy = -this.walkspeed;
    }
    else {
      this.dx = 0;
    }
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
    if (this.y + this.size < height) {
      this.dy += 2;
    }
    else {
      this.dy = 0;
    }
    
  }

  display() {
    rect(this.x, this.y, this.size);
  }

  moveMain() {
    this.x += this.dx;
    this.y += this.dy;
  }

  update() {
    this.gravity();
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

