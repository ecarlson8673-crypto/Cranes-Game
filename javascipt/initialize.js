{
    // show current room player is starting in
    document.getElementById(`room${room}`).style.display = "";
    // hide doors and show doors
    for (let i = 0; i < 4; i++) {
        if (roomFromDoor[room][i] == "none") {
            document.getElementsByClassName("door")[i].style.display = "none";
        }
    }

    // show map that is already explored
    for (let i = 0; i < roomExplored.length; i++) {
        if (roomExplored[i] == true) {
            // reveal room on map
            document.getElementById(`cover${i}`).style.display = "none";
        }
    }
    document.getElementById(`mapRoom${room}`).innerHTML = "X";

    // update number of keys found
    if (keysFound[0] == true) {
        document.getElementById("key1").style.backgroundColor = `rgb(${0}, ${0}, ${0})`;
    } else if (keysFound[1] == true) {
        document.getElementById("key2").style.backgroundColor = `rgb(${0}, ${0}, ${0})`;
    } else if (keysFound[0] == true) {
        document.getElementById("key3").style.backgroundColor = `rgb(${0}, ${0}, ${0})`;
    }
    let numberOfKeys = 0;
    for (let i = 0; i < keysFound.length; i++) {
        if (keysFound[i] == true) {
            numberOfKeys++;
        }
    }
    document.getElementById("keyNumberFound").innerHTML = numberOfKeys;

    // center game area
    let screenX = window.innerWidth;
    let screenY = window.innerHeight;

    document.getElementById("gameArea").style.left = `${(screenX - width) / 2}px`;
    document.getElementById("gameArea").style.top = `${(screenY - height) / 2}px`;
    
    let face = document.getElementById(currentFace);
    face.style.display = "";
    let character = document.getElementById("playerOuter");
    character.style.display = "";

    if (opened == false) {
        // start character
        let characterHeight = character.getBoundingClientRect().height;

        playerPosition[0] = (width / 2);
        playerPosition[1] = (characterHeight / 2);

        positionPlayer(playerPosition[0], playerPosition[1]);
    } else {
        // move player to door they came in through before reload
        if (enterDoor == 0) {
            positionPlayer(width - (character.getBoundingClientRect().width / 2) - 7, (height / 2));
        } else if (enterDoor == 1) {
            positionPlayer((width / 2), height - (character.getBoundingClientRect().height / 2) - 6);
        } else if (enterDoor == 2) {
            positionPlayer((character.getBoundingClientRect().width / 2) + 7, (height / 2));
        } else if (enterDoor == 3) {
            positionPlayer((width / 2), (character.getBoundingClientRect().height / 2) + 6);
        }
    }

    // add spikes to spike containers
    for (let i = 0; i < thinSpikePosition.length; i++) {
        let container = document.getElementById(`thinSpikeContainer${i}`);

        for (let j = 0; j < thinSpikePosition[i].length; j++) {
            let div = document.createElement("div");
            div.classList.add("text");
            div.id = `thinSpike${i}_${j}`;
            div.innerHTML = thinSpike;
            div.style.left = `${thinSpikePosition[i][j][0]}px`;
            div.style.top = `${thinSpikePosition[i][j][1]}px`;
            div.style.transform = `rotate(${thinSpikePosition[i][j][2]}deg)`;
            container.appendChild(div);
        }
    }
}