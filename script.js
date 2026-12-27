// konfiguracja menu

const menuPrzycisk = document.querySelector(".menu-toggle");
const menu = document.querySelector(".nav-links");
const ikonaMenu = menuPrzycisk.querySelector("img");

function zamknijMenu() {
    menu.classList.remove("menu-otwarte");
    menuPrzycisk.setAttribute("aria-expanded", "false");
    menuPrzycisk.setAttribute("aria-label", "Otwórz menu");
    ikonaMenu.setAttribute("src", "images/menu.svg");
}

menuPrzycisk.addEventListener("click", function () {
    const czyOtwarte = menu.classList.toggle("menu-otwarte");

    if (czyOtwarte) {
        menuPrzycisk.setAttribute("aria-expanded", "true");
        menuPrzycisk.setAttribute("aria-label", "Zamknij menu");
        ikonaMenu.setAttribute("src", "images/menu-close.svg");
    } else {
        zamknijMenu();
    }
});

const linkiMenu = menu.querySelectorAll("a");

linkiMenu.forEach(function (link) {
    link.addEventListener("click", zamknijMenu);
});

// konfiguracja formularza

const formularz = document.querySelector(".formularz");
const imie = document.querySelector("#imie");
const wiadomosc = document.querySelector("#wiadomosc");
const wybor = document.querySelector("#wybor");
const komunikatFormularza = document.querySelector("#komunikat-formularza");

const nazwyUslug = {
    "nie-wiem": "Jeszcze nie wiem",
    localseo: "Pozycjonowanie Lokalne",
    metaads: "Kampanie Meta Ads",
    googleads: "Kampanie Google Ads"
}

function czyImiePoprawne(tekst) {
    return tekst.length >= 2;
}

function czyWiadomoscPoprawna(tekstWiadomosci) {
    return tekstWiadomosci.length >= 10;
}

formularz.addEventListener("submit", function (event) {
    event.preventDefault();       //kiedy ta linia jest zakomentowana to strona się odświeża a jej ścieżka to /C:/Projekty...

    const czysteImie = imie.value.trim();
    const czystaWiadomosc = wiadomosc.value.trim();
    const klucz = wybor.value;


    if (czyImiePoprawne(czysteImie) !== true) {
        komunikatFormularza.textContent = "Imię musi mieć co najmniej 2 znaki!";
        return;
    } else {
        komunikatFormularza.textContent = "";
    }

    if (czyWiadomoscPoprawna(czystaWiadomosc) !== true) {
        komunikatFormularza.textContent = "Wiadomość musi mieć co najmniej 10 znaków!";
        return;
    } else {
        komunikatFormularza.textContent = "";
    }

    komunikatFormularza.textContent = `Dziękuję, ${czysteImie}! Wybrana usługa to: ${nazwyUslug[klucz]}`;

    formularz.reset();

});

