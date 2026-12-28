document.getElementById("map").innerHTML =
`<pre><br>
                                                            ________            
                                                            |      |            
                                                            |      |            
                                                            |______|            
                                                               ||               
________                                        ________    ___||___            
|      |                                        |      |____|      |            
|      |                                        |      |____|      |            
|______|                                        |______|    |______|            
   ||                                              ||          ||               
___||___    ________    ________                ___||___    ___||___            
|      |____|      |____|      |                |      |____|      |            
|      |____|      |____|      |                |      |____|      |            
|______|    |______|    |______|                |______|    |______|            
               ||          ||                      ||                           
            ___||___    ___||___    ________    ___||___                        
            |      |____|      |____|      |____|      |                        
            |      |____|      |____|      |____|      |                        
            |______|    |______|    |______|    |______|                        
                           ||          ||          ||                           
                        ___||___    ___||___    ___||___                        
                        |      |____|      |____|      |                        
                        |      |____|      |____|      |                        
                        |______|    |______|    |______|                        
                           ||                      ||                           
                        ___||___                ___||___    ________            
                        |      |                |      |____|      |            
                        |      |                |      |____|      |            
                        |______|                |______|    |______|            
                           ||                                  ||               
                        ___||___    ________                ___||___    ________
                        |      |____|      |                |      |____|      |
                        |      |____|      |                |      |____|      |
                        |______|    |______|                |______|    |______|
                                       ||                                       
                                    ___||___                                    
                                    |      |                                    
                                    |      |                                    
                                    |______|                                    
</pre>`;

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