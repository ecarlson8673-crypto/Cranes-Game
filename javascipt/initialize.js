{
    // show current room player is starting in
    document.getElementById(`room${room}`).style.display = "";

    // center game area
    let screenX = window.innerWidth;
    let screenY = window.innerHeight;

    document.getElementById("gameArea").style.left = `${(screenX - width) / 2}px`;
    document.getElementById("gameArea").style.top = `${(screenY - height) / 2}px`;

    // start character
    let character = document.getElementById("playerOuter");
    let characterHeight = character.getBoundingClientRect().height;
    let characterWidth = character.getBoundingClientRect().width;

    playerPosition[0] = (width / 2) - (characterWidth / 2);
    playerPosition[1] = (height / 4) - (characterHeight / 2);

    character.style.display = "";
    character.style.left = `${playerPosition[0]}px`;
    character.style.top = `${playerPosition[1]}px`;

    let face = document.getElementById(currentFace);
    let faceLeft = character.offsetLeft + (character.getBoundingClientRect().width / 2) - 9;
    let faceTop = character.offsetTop - 3;
    face.style.display = "";
    face.style.left = `${faceLeft}px`;
    face.style.top = `${faceTop}px`;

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