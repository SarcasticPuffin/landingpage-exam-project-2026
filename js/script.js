"use strict";

const buttons = [
    {
        button: document.getElementById("chill-button"),
        image: document.getElementById("chill-light-off"),
        off: "img/chill-light-off.png",
        on: "img/chill-light-on.png"
    },
    {
        button: document.getElementById("sunset-button"),
        image: document.getElementById("sunset-light-off"),
        off: "img/sunset-light-off.png",
        on: "img/sunset-light-on.png"
    },
    {
        button: document.getElementById("party-button"),
        image: document.getElementById("party-light-off"),
        off: "img/party-light-off.png",
        on: "img/party-light-on.png"
    }
];

let toggle = false;
lightOff.addEventListener('click', function(){

 toggle = !toggle;
    if(toggle){
        lightOff.src = 'img/chill-light-off.png';
    }else{
        lightOff.src = 'img/chill-light-on.png';
    }

});