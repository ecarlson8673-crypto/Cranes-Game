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
            enterDoor = i;
            localStorage.setItem("enterDoor", JSON.stringify(enterDoor));
        }
    }

    // if player hit door move to next room
    if (doorWentThrough != "none") {
        // remove position from previous room on map
        document.getElementById(`mapRoom${room}`).innerHTML = " ";

        // move to next room
        if (roomFromDoor[room][doorWentThrough] != "none") {
            room = roomFromDoor[room][doorWentThrough];
            localStorage.setItem("room", JSON.stringify(room));
        }

        // show the current room and hide old room
        showCurrentRoom();

        // reveal room on map
        document.getElementById(`cover${room}`).style.display = "none";
        document.getElementById(`mapRoom${room}`).innerHTML = "X";

        // move player
        switch (doorWentThrough) {
            case 0:
                positionPlayer(width - (character.width / 2) - 7, playerPosition[1]);
                break;
            case 1:
                positionPlayer(playerPosition[0], height - (character.height / 2) - 6);
                break;
            case 2:
                positionPlayer((character.width / 2) + 7, playerPosition[1]);
                break;
            case 3:
                positionPlayer(playerPosition[0], (character.height / 2) + 6);
                break;
        }

        // stop the character from moving
        moving = false;

        // if in key room increase number of keys found
        if (room == 23) {
            keysFound[0] = true;
            document.getElementById("key1").style.backgroundColor = `rgb(${0}, ${0}, ${0})`;
        } else if (room == 14) {
            keysFound[1] = true;
            document.getElementById("key2").style.backgroundColor = `rgb(${0}, ${0}, ${0})`;
        } else if (room == 17) {
            keysFound[2] = true;
            document.getElementById("key3").style.backgroundColor = `rgb(${0}, ${0}, ${0})`;
        }
        localStorage.setItem("keysFound", JSON.stringify(keysFound));

        // update number of keys found on intro screen
        let numberOfKeys = 0;
        for (let i = 0; i < keysFound.length; i++) {
            if (keysFound[i] == true) {
                numberOfKeys++;
            }
        }
        document.getElementById("keyNumberFound").innerHTML = numberOfKeys;

        // expore room set to true
        roomExplored[room] = true;
        localStorage.setItem("roomExplored", JSON.stringify(roomExplored));
    }
}

// function to show room and hide old room
function showCurrentRoom() {
    for (let i = 0; i < 24; i++) {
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