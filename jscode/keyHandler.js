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
    32: null,
    16: null,
    49: null,
    50: null,
    51: null,
  },
  held : {
    65: () => player.baseMovement('left'),
    68: () => player.baseMovement('right'),
  },
}

function heldKeys() {
  if (keyIsDown(65)) {
    console.log('A is being held');
  }
}

function keyPressed() {
}

function mousePressed() {

}
