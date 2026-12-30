// basis for velocity https://editor.p5js.org/7021835/sketches/hYwzTPrAb

const GRAVITY = 1.5;
const DELTATIME = 1.67;
const AIR_RESIST = 0.9;
const GROUND_FRICTION = 0.15;
const ENTITY_DIRECTIONS = {
  up : Math.PI/2,
  down : Math.PI + Math.PI/2,
  left : Math.PI,
  right : 0,
} ;

let player;
let playerSettings;

let dummy;
let dummySettings;

class Entities {
  constructor(settings) {
    this.x = settings.positions.x;
    this.y = settings.positions.y;

    this.dx = 0;
    this.dy = 0;

    this.size = settings.properties.size;
    this.horizontal_face = settings.properties.horizontal_face
    this.mass = settings.properties.mass;
    this.drag = settings.properties.drag;

    this.velocity_selection = settings.velocities;
  }
}

class Player extends Entities {
  constructor() {
    super(playerSettings);
  }


  baseMovement() {
    if (keyIsDown('d')) {
      this.horizontal_face = ENTITY_DIRECTIONS.right
      this.addVelocities(this.velocity_selection.base_walkspeed, this.horizontal_face, 'horizontal');
    }
    else if (keyIsDown('a')) {
      this.horizontal_face = ENTITY_DIRECTIONS.left
      this.addVelocities(this.velocity_selection.base_walkspeed, this.horizontal_face, 'horizontal');
    }

    if (!keysBeingPressed[' '] && keyIsDown(' ')) {
      this.addVelocities(this.velocity_selection.jump_power, ENTITY_DIRECTIONS.up, 'vertical');
    }

    if (!keysBeingPressed['q'] && keyIsDown('q')) {
      this.dy = 0;
      this.addVelocities(this.velocity_selection.dash, this.horizontal_face, 'horizontal');
    }
  }

  addVelocities(thrust, theta, direction) {
    let accel = 0;
    let delta = 0;
    if (direction === 'vertical') {
      accel = thrust*sin(theta)/this.mass;
      delta = accel*DELTATIME;
      this.dy = 0;
      this.dy += delta;
    }
    else if (direction === 'horizontal') {
      accel = thrust*cos(theta)/this.mass;
      delta = accel*DELTATIME;
      this.dx += delta;
    }
  }

  dragFunction() {

    if (Math.abs(this.dx) > 0.15) {
      this.dx *= AIR_RESIST - GROUND_FRICTION;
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

  movePlayer() {
    this.x += this.dx;
    this.y += this.dy;
  }

  update() {
    this.gravity();
    this.baseMovement();
    this.movePlayer();
    this.dragFunction();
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
    positions : {
      x : width/2,
      y : height/2,
    } , 
    properties : {
      size : 50,
      horizontal_face : ENTITY_DIRECTIONS.right,
      mass : 5,
      drag : 0,
    } ,
    velocities : {
      base_walkspeed : 5,
      dash : 100,
      jump_power : -50,
    } ,
  } ;
  
  player = new Player(playerSettings);
}

