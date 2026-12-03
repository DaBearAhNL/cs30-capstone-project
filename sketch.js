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

let keys = {
  'w': false,
  'a' : false,
  's' : false,
  'd' : false
} ;

let keyRecorder = [];




class Ranged {
  constructor(type) {
    this.type = type;
    this.subs = [];
  }

  

}

class Dual extends Ranged {
  constructor(name, type) {
    super(type);
    this.name = name;
  }

}

class Cannon extends Ranged {
  constructor(name, type) {
    super(type);
    this.name = name;
  }

}

class Melee {
  constructor(type) {
    this.type = type;
    this.subs = [];
  }

}

class Sword1 extends Melee {
  constructor(name, type) {
    super(type);
    this.name = name;
  }

}

class Sword2 extends Melee {
  constructor(name, type) {
    super(type);
    this.name = name;
  }

}

class Specials {
  constructor(type) {
    this.type = type;
    this.subs = [];
  }

}

class Bomb extends Specials {
  constructor(name, type) {
    super(type);
    this.name = name;
  }

}

class Lightning extends Specials {
  constructor(name, type) {
    super(type);
    this.name = name;
  }
}

let dualGuns;
let strongCannon;
let redSword;
let flyingSword;
let bombTool;
let summonableLightning;

let rangedSelection;
let meleeSelection;
let specialSelection;
let inventory = [];

let curWeapon;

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





async function setup() {
  createCanvas(windowWidth, windowHeight);

  rangedSelection = new Ranged('gun');
  meleeSelection = new Melee('sword');
  specialSelection = new Specials('special');

  dualGuns = new Dual('two items', 'gun');
  strongCannon = new Cannon('heaven pierce her', 'gun');
  redSword = new Sword1('murasama', 'sword');
  flyingSword = new Sword2('monomer', 'sword');
  bombTool = new Bomb('a bomb', 'sword');
  summonableLightning = new Lightning('zeus', 'sword');
  
  rangedSelection.subs.push(dualGuns, strongCannon);
  meleeSelection.subs.push(redSword, flyingSword);
  specialSelection.subs.push(bombTool, summonableLightning);

  inventory.push(rangedSelection);
  inventory.push(meleeSelection);
  inventory.push(specialSelection);

  playerSettings = { x : width/2, y : height/2};
  player = new Player(playerSettings);

  curWeapon = inventory[0].subs[0].name;
}

function draw() {
  background(220);
  keyStateBooleans();

  player.move();
  player.display();

  console.log(curWeapon);
}

function keyStateBooleans() { // 2 and a half work periods and this is the code i just needed, omfg bruh
  for (k in keys) {
    keys[k] = false;
    if (keyIsDown(k)) {
      keys[k] = true;
    }
  }
}

function changeItem() {
  
}