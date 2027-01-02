class Weapon {
  constructor(setting) {
    this.name;
  }

  firingTest() {
    console.log(this.name)
  }
}

class Gun {
  constructor() {
    this.name = 'Giles and Goransson'
  }
}

class Melee { 
  constructor() {
    this.name = 'King Geedorah'
  }
}

class Special {
  constructor() {
    this.name = 'Blackberry'
  }
}

let gunWeapon = new Gun();
let meleeWeapon = new Melee();
let specialWeapon = new Special();

function initiateWeapons() {
  gunSettings = {
    name : 'Giles and Goransson'
  }
  meleeSettings = {
    name : 'King Geedorah'
  }
  specialSettings = {
    name : 'Blackerberry'
  }
}