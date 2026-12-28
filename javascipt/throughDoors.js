// when the player hits a door move them to the next room
// check if player hit door
setInterval(hitDoor, 100);
function hitDoor() {
    let character = document.getElementById("playerOuter").getBoundingClientRect();

    let doorWentThrough = "none";

    for (let i = 0; i < 4; i++) {
        let door = document.getElementsByClassName("door")[i].getBoundingClientRect();

        // check if player hit door
        if (!(character.top + character.height < door.top || character.top > door.top + door.height || character.left + character.width < door.left || character.left > door.left + door.width)) {
            doorWentThrough = i;
        }
    }

    // if player hit door move to next room
    if (doorWentThrough != "none") {
        // move to next room
        if (roomFromDoor[room][doorWentThrough] != "none") {
            room = roomFromDoor[room][doorWentThrough];
        }

        // show the current room and hide old room
        showCurrentRoom();

        // move player
        switch (doorWentThrough) {
            case 0:
                positionPlayer(playerPosition[0] + width - character.width - 6, playerPosition[1]);
                break;
            case 1:
                positionPlayer(playerPosition[0], playerPosition[1] + height - character.height - 6);
                break;
            case 2:
                positionPlayer(playerPosition[0] - width + character.width + 6, playerPosition[1]);
                break;
            case 3:
                positionPlayer(playerPosition[0], playerPosition[1] - height + character.height + 6);
                break;
        }

        // stop the character from moving
        moving = false;
    }
}

// function to show room and hide old room
function showCurrentRoom() {
    for (let i = 0; i < 23; i++) {
        document.getElementById(`room${i}`).style.display = "none";
    }

    // hide and show doors that are needed
    for (let i = 0; i < 4; i++) {
        if (roomFromDoor[room][i] == "none") {
            document.getElementsByClassName("door")[i].style.display = "none";
        } else {
            document.getElementsByClassName("door")[i].style.display = "";
        }
    }

    document.getElementById(`room${room}`).style.display = "";
}