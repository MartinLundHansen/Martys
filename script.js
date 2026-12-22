"use strict";

/* MOBILMENU */

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");

function setMenu(isOpen) {
    navigation.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "LUK ✕" : "MENU ☰";
}

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function () {
        setMenu(!navigation.classList.contains("open"));
    });

    navigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            setMenu(false);
        });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && navigation.classList.contains("open")) {
            setMenu(false);
            menuToggle.focus();
        }
    });
}

/* COPYRIGHT */

const year = document.getElementById("year");

if (year) {
    year.textContent = String(new Date().getFullYear());
}
