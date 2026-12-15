let keysBeingPressed = {} ;

let keyInstanceRecorder = [];

function detectNewKeyPressed() {
  if (key) {
    if (typeof key !== 'object' && !(key in keysBeingPressed)) {
      let newKey = {[key] : true};
      Object.assign(keysBeingPressed, newKey);
    }
  }
  keyPressed = () => {
    if (key === keyInstanceRecorder.at(-1)) {
      if (!(key in keysBeingPressed)) {
        keyInstanceRecorder.push(key);
      }
    }     
    else {
      keyInstanceRecorder.push(key);
    }
    console.log(keyInstanceRecorder);
  } ;
}

function keyStateBooleans() {
  for (let keys in keysBeingPressed) {
    if (!keyIsDown(keys)) {
      delete keysBeingPressed[keys];
    }
  }
  if (keyIsDown(key)) {
    keysBeingPressed[key] = true;
  }
}

// hopefully the philosophy behind this works as intended where whenever i press an input in keyInstanceRecorder, an event that needs to detect if that key is there will
// take it from the recorder and put it in their own recorder maybe to then activate said event