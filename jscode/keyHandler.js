// let keysBeingPressed = {};

// let keyInstanceRecorder = [];

// function detectNewKeyPressed() {
//   keyPressed = () => {
//     if (key === keyInstanceRecorder.at(-1)) {
//       if (!(key in keysBeingPressed)) {
//         keyInstanceRecorder.push(key);
//       }
//     }     
//     else {
//       keyInstanceRecorder.push(key);
//     }

//     if (!(key in keysBeingPressed)) {
//       let newKey = {[key] : true};
//       Object.assign(keysBeingPressed, newKey);
//     }
//   } ;
// }

// function keyStateBooleans() {
//   for (let keys in keysBeingPressed) {
//     if (!keyIsDown(keys)) {
//       keysBeingPressed[keys] = false;
//     }
//     else {
//       keysBeingPressed[keys] = true;
//     }
//   }
// }

const INPUTS = {
  pressed : {
    'Space': () => player.jump(),
    'ShiftLeft': () => player.dash(),
    'ControlLeft': () => player.groundSlam(),
    'Digit1': () => player.switchWeapons(player.inventory.indexOf('gun')),
    'Digit2': () => player.switchWeapons(player.inventory.indexOf('sword')),
    'Digit3': () => player.switchWeapons(player.inventory.indexOf('bomb')),
    'KeyF': null,
  },
  held : {
    'KeyA': () => player.baseMovement('left'),
    'KeyD': () => player.baseMovement('right'),
  },
}

function heldKeys() {
  for (let [input, inputFunction] of Object.entries(INPUTS.held)) {
    if (keyIsDown(input)) {
      inputFunction();
    }
  }
  
}

function keyPressed() {
  if (code in INPUTS.pressed) {
    INPUTS.pressed[code]();
  }
}

function mousePressed() {
  player.fireTest()
}
