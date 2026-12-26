// when the player hits a door move them to the next room
// check if player hit door
let leftDoor = true;
setInterval(hitDoor, 100);
function hitDoor() {
    let character = document.getElementById("playerOuter").getBoundingClientRect();

    let doorWentThrough = "none";

    for (let i = 0; i < 4; i++) {
        let door = document.getElementsByClassName("door")[i].getBoundingClientRect();

        // check if player hit door
        let onDoor = false;
        if (!(character.top + character.height < door.top || character.top > door.top + door.height || character.left + character.width < door.left || character.left > door.left + door.width)) {
            if (leftDoor == true) {
                doorWentThrough = i;
            } else {
                onDoor = true;
            }
        }

        if (onDoor == true) {
            leftDoor = false;
        } else {
            leftDoor = true;
        }
    }

    // if player hit door move to next room
    if (doorWentThrough != "none") {
        // move to next room
        if (roomFromDoor[room][doorWentThrough] != "") {
            room = roomFromDoor[room][doorWentThrough];
        }

        // show the current room and hide old room
        showCurrentRoom();
    
        document.getElementById("ex").innerHTML = room;
    }
}

// function to show room and hide old room
function showCurrentRoom() {
    for (let i = 0; i < 23; i++) {
        document.getElementById(`room${i}`).style.display = "none";
    }

    document.getElementById(`room${room}`).style.display = "";
}