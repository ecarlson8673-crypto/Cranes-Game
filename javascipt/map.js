// this is a map of all the rooms. rooms will only appear on the map if they are entered
document.addEventListener("keydown", keyDown);
function keyDown(event) {
    let key = event.key;

    // show map on m key press
    if (key == "m") {
        if (showMap == true) {
            document.getElementById("map").style.display = "";
        } else {
            document.getElementById("map").style.display = "none";
        }
        showMap = !showMap;
    }
}