let keys = {
} ;

let keyInstanceRecorder = [];

function detectNewKeyPressed(e) {
  if (typeof e !== 'object' && !(e in keys)) {
    let newKey = {e};
    let keyProperties = {beenPressed : false};
    Object.assign(newKey, keyProperties);
    Object.assign(keys, newKey);
  }
}

function keyStateBooleans() {
  for (k in keys) {
    keys[k] = false;
    if (keyIsDown(k)) {
      keys[k] = true;
      console.log(keys);
    }
  }
}
