"use strict";

//light mode toggle
const lightModesSection = document.querySelector(".light-modes-section");
const speakerImage = document.getElementById("speaker-image");

const buttons = [
    {
        button: document.getElementById("chill-button"),
        image: document.getElementById("chill-light-off"),
        off: "img/chill-light-off.png",
        on: "img/chill-light-on.png",
        speaker: "img/speaker-chill-light.png",
        gradient: "chill-active"
    },
    {
        button: document.getElementById("sunset-button"),
        image: document.getElementById("sunset-light-off"),
        off: "img/sunset-light-off.png",
        on: "img/sunset-light-on.png",
        speaker: "img/speaker-sunset-light.png",
        gradient: "sunset-active"
    },
    {
        button: document.getElementById("party-button"),
        image: document.getElementById("party-light-off"),
        off: "img/party-light-off.png",
        on: "img/party-light-on.png",
        speaker: "img/speaker-party-light.png",
        gradient: "party-active"
    }
];


buttons.forEach(item => {
    item.button.addEventListener("click", function() {

        const isOn = item.image.src.includes("-off");

        buttons.forEach(other => {
            other.image.src = other.off;
        });

        speakerImage.src = "img/lumina-one-light-off.png";

        lightModesSection.classList.remove(
        "chill-active",
        "sunset-active",
        "party-active"
        );


        if (isOn) {

            item.image.src = item.on;
            speakerImage.src = item.speaker;

           lightModesSection.classList.add(item.gradient);
        }

    });
});

//image carousel

const slider = document.querySelector(".slider");
const slides = document.querySelectorAll(".slide");
const nextButton = document.querySelector(".next");
const prevButton = document.querySelector(".prev");

let slideIndex = 0;

function showSlide() {
    const slideWidth = slides[0].getBoundingClientRect().width;
    const gap = 20;

    slider.style.transform =
        `translateX(-${slideIndex * (slideWidth + gap)}px)`;
}

nextButton.addEventListener("click", function() {
    const maxIndex = slides.length - 3;

    if (slideIndex < maxIndex) {
        slideIndex++;
        showSlide();
    }
});

prevButton.addEventListener("click", function() {
    if (slideIndex > 0) {
        slideIndex--;
        showSlide();
    }
});