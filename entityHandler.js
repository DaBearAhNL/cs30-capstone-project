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
    this.dx = (keysBeingPressed.d ? 5 : 0) - (keysBeingPressed.a ? 5 : 0);
    this.dy = (keysBeingPressed.s ? 5 : 0) - (keysBeingPressed.w ? 5 : 0);

    this.x += this.dx;
    this.y += this.dy;
  }
  display() {
    rect(this.x, this.y, 50, 50);
  }
}
class Dummy extends Entities {
  constructor(settings) {
    super();
    this.x = settings.x;
    this.y = settings.y;
    this.dx = settings.dx;
    this.dy = settings.dy;
    this.walkspeed = settings.walkspeed;
    this.size = settings.size;
  }
}

let player;