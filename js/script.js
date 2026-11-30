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

buttons.forEach(item => {
    item.button.addEventListener("click", function() {

        const isOn = item.image.src.includes("-off");

        buttons.forEach(other => {
            other.image.src = other.off;
        });

        if (isOn) {
            item.image.src = item.on;
        }

    });S
});