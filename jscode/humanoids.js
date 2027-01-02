// basis for velocity https://editor.p5js.org/7021835/sketches/hYwzTPrAb

const GRAVITY = 1.5;
const DELTATIME = 1.67;
const AIR_RESIST = {
  max : 0.75,
  min : 0.95 ,
} ;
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

class Humanoids {
  constructor(settings) {
    this.x = settings.positions.x;
    this.y = settings.positions.y;

    this.dx = 0;
    this.dy = 0;

    this.size = settings.properties.size;
    this.horizontal_face = settings.properties.horizontal_face
    this.mass = settings.properties.mass;
    this.drag = settings.properties.drag;
    this.isAirborne = settings.properties.isAirborne;
    this.currentWeapon = settings.properties.currentWeapon;

    this.velocity_selection = settings.velocities;
  }

  // baseMovement() {
  //   if (keyIsDown('d')) {
  //     this.horizontal_face = ENTITY_DIRECTIONS.right
  //     this.addVelocities(this.velocity_selection.base_walkspeed, this.horizontal_face, 'horizontal');
  //   }
  //   else if (keyIsDown('a')) {
  //     this.horizontal_face = ENTITY_DIRECTIONS.left
  //     this.addVelocities(this.velocity_selection.base_walkspeed, this.horizontal_face, 'horizontal');
  //   }

  //   if (!keysBeingPressed[' '] && keyIsDown(' ')) {
  //     this.addVelocities(this.velocity_selection.jump_power, ENTITY_DIRECTIONS.up, 'vertical');
  //   }

  //   if ((!keysBeingPressed['q'] || !('q' in keysBeingPressed)) && keyIsDown('q')) {
  //     this.dy = 0;
  //     this.addVelocities(this.velocity_selection.dash, this.horizontal_face, 'horizontal');
  //   }
  // }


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
    else if (direction === 'custom') {

    }
  }

  dragFunction() {
    if (Math.abs(this.dx) > 0.15) {
      this.dx *= AIR_RESIST.max;
    }
    else if (Math.abs(this.dx) <= 0.15) {
      this.dx = 0;
    }
  }
  
  checkForBorders() {
    let xBorderCheck = null;
    let yBorderCheck = null;

    if (this.x < 0) {
      xBorderCheck = 'left';
    }
    else if (this.x + this.size > width) {
      xBorderCheck = 'right';
    }

    if (this.y < 0) {
      yBorderCheck = 'up';
    }
    else if (this.y + this.size > height) {
      yBorderCheck = 'down';
    }

    return [xBorderCheck, yBorderCheck];
  }

  preventOutOfBounds(borders) {
    if (borders[0] === 'left') {
      this.x = 0;
    }
    else if (borders[0] === 'right') {
      this.x = width - this.size;
    }

    if (borders[1] === 'up') {
      this.y = 0;
    }
    else if (borders[1] === 'down') {
      this.y = height - this.size;
    }
  }

  checkAirborneState(airborneState) {
    this.isAirborne = airborneState === 'down' ? false : true;
  }

  gravity() {
    let addGrav = this.y + this.size < height ? GRAVITY : 0;
    this.dy += addGrav;
  }

  display() {
    rect(this.x, this.y, this.size);
  }

  moveHumanoid() {
    this.x += this.dx;
    this.y += this.dy;
  }

  update() {
    this.gravity();
    this.moveHumanoid();
    this.dragFunction();

    let borders = this.checkForBorders();

    this.checkAirborneState(borders[1]);
    this.preventOutOfBounds(borders);
    this.display();
  }
}




class Player extends Humanoids {
  constructor() {
    super(playerSettings);
    this.inventory = ['gun','sword','bomb'];
    this.currentWeapon = equipWeapon.get(this.inventory[this.inventory.indexOf('gun')]);
    this.previousWeapon = null;
  }

  baseMovement(direction) {
    if (direction === 'left') {
      this.horizontal_face = ENTITY_DIRECTIONS.left;
    }
    else if (direction === 'right') {
      this.horizontal_face = ENTITY_DIRECTIONS.right;
    }
    this.addVelocities(this.velocity_selection.base_walkspeed, this.horizontal_face, 'horizontal')
  }

  jump() {
    this.addVelocities(this.velocity_selection.jump_power, ENTITY_DIRECTIONS.up, 'vertical');
  }

  groundSlam() {
    this.addVelocities(this.velocity_selection.slam, ENTITY_DIRECTIONS.down, 'vertical');
  }

  dash() {
    this.addVelocities(this.velocity_selection.dash, this.horizontal_face, 'horizontal');
  }

  switchWeapons(weapon) {
    if (Number.isInteger(weapon) && weapon < this.inventory.length) {
      this.currentWeapon = equipWeapon.get(this.inventory[weapon]);
    }
    
  }

  fireTest() {
    console.log(this.currentWeapon.name);
  }
}


class Dummy extends Humanoids {
  constructor() {
    super();
    
  }
}

function initiateHumanoids() {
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
      isAirborne : false,
    } ,
    velocities : {
      base_walkspeed : 5,
      dash : 100,
      jump_power : -50,
      slam : -150,
    } ,
  } ;
  
  player = new Player(playerSettings);
}

