// this is a map of all the rooms. rooms will only appear on the map if they are entered
document.addEventListener("keydown", keyDown);
function keyDown(e) {
    let key = e.key;

    document.getElementById("ex").innerHTML = key;
}