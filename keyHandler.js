let keys = {
} ;

let keyInstanceRecorder = [];

function detectNewKeyPressed(e) {
  if (e) {
    if (typeof e !== 'object' && !(e in keys)) {
      let newKey = {[e] : true};
      Object.assign(keys, newKey);
    }
  }
}

function keyStateBooleans(e) {
  
  if (keyIsDown(e)) {
    keys[e] = true;
    console.log(key, keys);
  }
  window.keyReleased = () => {
    keys[e] = false;
    delete keys[e];
  } ;

  
}



