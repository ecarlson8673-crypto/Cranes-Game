// clear the local storage for this project. Remove keys found, rooms explored, and restart at room 0
{
    // key that was pressed
    let key = "";

    // whether the r key is down or not
    let rKeyDown = false;

    // timer
    let timer;

    document.addEventListener("keydown", startClearStorage);
    function startClearStorage(event) {
        key = event.key;
        if (key == "r" && rKeyDown == false) {
            rKeyDown = true;
            timer = new Date().getTime();
            document.getElementById("ex").innerHTML = timer;
        }
    }

    document.addEventListener("keyup", clearStorage);
    function clearStorage(event) {
        key = event.key;
        
        let currentTime = new Date().getTime();

        // check if r key was held down more than 3 seconds
        if (key == "r") {
            rKeyDown = false;

            if ((timer + 3000) < currentTime) {
                // clear the local storage
                localStorage.clear();
                document.getElementById("ex").innerHTML = "reset";
            }
        }
    }
}