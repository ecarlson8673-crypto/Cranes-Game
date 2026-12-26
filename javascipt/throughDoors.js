// when the player hits a door move them to the next room
// check if player hit door
setInterval(hitDoor, 100);
function hitDoor() {
    let character = document.getElementById("playerOuter").getBoundingClientRect();
    
    for (let i = 0; i < 4; i++) {
        let door = document.getElementsByClassName("door")[i].getBoundingClientRect();

        // check if player hit door
        if (!(character.top + character.height < door.top || character.top > door.top + door.height || character.left + character.width < door.left || character.left > door.left + door.width)) {
            document.getElementById("ex").innerHTML = "hit door " + i;
        }
    }
}