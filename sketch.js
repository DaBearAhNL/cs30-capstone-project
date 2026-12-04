// Capstone Project
// Newell Devera
// START DATE : 11/25/2026
//

let playerSettings = {
  x : 0,
  y : 0,
  dx : 0,
  dy : 0,
  walkspeed : 10,
  size : 50,
} ;

let keys = {
  'w' : false,
  'a' : false,
  's' : false,
  'd' : false,
  '1' : false,
  '2' : false,
  '3' : false,
  'e' : false,
} ;



class Weapons {
  constructor() {
    this.name = 'idk';
  }
}

class Dual extends Weapons {
  constructor() {
    super();
    this.name = 'two guns';
  }
}
class Piercer extends Weapons {
  constructor() {
    super();
    this.name = 'heaven pierce her';
  }
}
class Red extends Weapons {
  constructor() {
    super();
    this.name = 'king geedorah';
  }
}
class Flying extends Weapons {
  constructor() {
    super();
    this.name = 'monomer';
  }
}
class Bomb extends Weapons {
  constructor() {
    super();
    this.name = 'bomb';
  }
}
class Thunder extends Weapons {
  constructor() {
    super();
    this.name = 'zeus';
  }
}

let duelwield = new Dual();
let sniper = new Piercer();
let redsword = new Red();
let flyingsword = new Flying();
let bombtool = new Bomb();
let zeustool = new Thunder();

const meleeSelection = [duelwield, sniper];
const rangedSelection = [redsword, flyingsword];
const specialSelection = [bombtool, zeustool];
const weaponInventory = [meleeSelection, rangedSelection, specialSelection];

let selectionOn = meleeSelection;
let weaponOn;
let currentWeapon;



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
  changeItem();

  
}

function keyStateBooleans() { // 2 and a half work periods and this is the code i just needed, omfg bruh
  for (k in keys) {
    keys[k] = false;
    if (keyIsDown(k)) {
      keys[k] = true;
    }
  }
}

function* cycleSubTypes(selectionOn) {
  while (selectionOn) {
    yield* selectionOn;
  }
}

function changeItem() {
  let dissonancePreventor = false;
  if (keys[1]) {
    selectionOn = meleeSelection;
    
  }
  else if (keys[2]) {
    selectionOn = rangedSelection;
  }
  else if (keys[3]) {
    selectionOn = specialSelection;
    
  }

  weaponOn = cycleSubTypes(selectionOn);
  currentWeapon = weaponOn.next().value;
  console.log(selectionOn);
  console.log(currentWeapon);

  // if (keys['e']) {
  //   currentWeapon = weaponOn.next().value;
  //   console.log(selectionOn);
  //   console.log(currentWeapon);
  // }

}