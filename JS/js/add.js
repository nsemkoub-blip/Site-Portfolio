const body = document.querySelector("body");
const bouton = document.querySelector(".btn-sombre");

function basculer() {
    body.classList.toggle("sombre");
}

bouton.addEventListener("click", basculer);
