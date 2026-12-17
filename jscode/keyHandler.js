let keysBeingPressed = {};

let keyInstanceRecorder = [];

function detectNewKeyPressed() {
  keyPressed = () => {
    if (key === keyInstanceRecorder.at(-1)) {
      if (!(key in keysBeingPressed)) {
        keyInstanceRecorder.push(key);
      }
    }     
    else {
      keyInstanceRecorder.push(key);
    }

    if (typeof key !== 'object' && !(key in keysBeingPressed)) {
      let newKey = {[key] : true};
      Object.assign(keysBeingPressed, newKey);
    }
  } ;
}

function keyStateBooleans() {
  for (let keys in keysBeingPressed) {
    if (!keyIsDown(keys)) {
      keysBeingPressed[keys] = false;
    }
    else {
      keysBeingPressed[keys] = true;
    }
  }
}