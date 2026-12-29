document.getElementById("map").innerHTML =
`<pre><br>
                                                            ________            
                                                            |      |            
                                                            |   <span id="mapRoom19"> </span>  |            
                                                            |______|            
                                                               ||               
________                                        ________    ___||___            
|      |                                        |      |____|      |            
|   <span id="mapRoom23"> </span>  |                                        |   <span id="mapRoom10"> </span>  |____|   <span id="mapRoom18"> </span>  |            
|______|                                        |______|    |______|            
   ||                                              ||          ||               
___||___    ________    ________                ___||___    ___||___            
|      |____|      |____|      |                |      |____|      |            
|   <span id="mapRoom22"> </span>  |____|   <span id="mapRoom21"> </span>  |____|   <span id="mapRoom6"> </span>  |                |   <span id="mapRoom5"> </span>  |____|   <span id="mapRoom9"> </span>  |            
|______|    |______|    |______|                |______|    |______|            
               ||          ||                      ||                           
            ___||___    ___||___    ________    ___||___                        
            |      |____|      |____|      |____|      |                        
            |   <span id="mapRoom20"> </span>  |____|   <span id="mapRoom3"> </span>  |____|   <span id="mapRoom0"> </span>  |____|   <span id="mapRoom1"> </span>  |                        
            |______|    |______|    |______|    |______|                        
                           ||          ||          ||                           
                        ___||___    ___||___    ___||___                        
                        |      |____|      |____|      |                        
                        |   <span id="mapRoom7"> </span>  |____|   <span id="mapRoom2"> </span>  |____|   <span id="mapRoom4"> </span>  |                        
                        |______|    |______|    |______|                        
                           ||                      ||                           
                        ___||___                ___||___    ________            
                        |      |                |      |____|      |            
                        |   <span id="mapRoom11"> </span>  |                |   <span id="mapRoom8"> </span>  |____|   <span id="mapRoom15"> </span>  |            
                        |______|                |______|    |______|            
                           ||                                  ||               
                        ___||___    ________                ___||___    ________
                        |      |____|      |                |      |____|      |
                        |   <span id="mapRoom12"> </span>  |____|   <span id="mapRoom13"> </span>  |                |   <span id="mapRoom16"> </span>  |____|   <span id="mapRoom17"> </span>  |
                        |______|    |______|                |______|    |______|
                                       ||                                       
                                    ___||___                                    
                                    |      |                                    
                                    |   <span id="mapRoom14"> </span>  |                                    
                                    |______|                                    
</pre>
<div id="cover0"></div>
<div id="cover1" class="mapCover"></div>
<div id="cover2" class="mapCover"></div>
<div id="cover3" class="mapCover"></div>
<div id="cover4" class="mapCover"></div>
<div id="cover5" class="mapCover"></div>
<div id="cover6" class="mapCover"></div>
<div id="cover7" class="mapCover"></div>
<div id="cover8" class="mapCover"></div>
<div id="cover9" class="mapCover"></div>
<div id="cover10" class="mapCover"></div>
<div id="cover11" class="mapCover"></div>
<div id="cover12" class="mapCover"></div>
<div id="cover13" class="mapCover"></div>
<div id="cover14" class="mapCover"></div>
<div id="cover15" class="mapCover"></div>
<div id="cover16" class="mapCover"></div>
<div id="cover17" class="mapCover"></div>
<div id="cover18" class="mapCover"></div>
<div id="cover19" class="mapCover"></div>
<div id="cover20" class="mapCover"></div>
<div id="cover21" class="mapCover"></div>
<div id="cover22" class="mapCover"></div>
<div id="cover23" class="mapCover"></div>`;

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