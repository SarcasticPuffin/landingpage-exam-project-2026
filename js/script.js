"use strict";

const lightOff = document.getElementById("chill-light-off");

let toggle = false;
lightOff.addEventListener('click', function(){

 toggle = !toggle;
    if(toggle){
        lightOff.src = 'img/chill-light-off.png';
    }else{
        lightOff.src = 'img/chill-light-on.png';
    }

});