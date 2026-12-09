let keys = {
} ;

let keyInstanceRecorder = [];

function detectNewKeyPressed(item) {
  let itemData = {};
  if (item) {
    if (typeof item !== 'object' && !(item in keys)) {
      let newKey = {[item] : true};
      
      
      Object.assign(keys, newKey);
      
    }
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


