const cards = document.querySelectorAll("section > div > article");
const ranking = document.querySelector("#ranking");
const abrirRank = document.querySelector("#abrir-rank");
const fecharRank = document.querySelector("#fechar-rank");

cards.forEach(card => {

    const front = card.querySelector(":scope > div:first-child");

    const closeButton = card.querySelector(
        ":scope > div:last-child > div:last-child > button:first-child"
    );

    front.addEventListener("click", () => {
        card.dataset.flipped = "true";
    });

    closeButton.addEventListener("click", (event) => {
        event.stopPropagation();
        card.dataset.flipped = "false";
    });

});


// Abrir ranking
abrirRank.addEventListener("click", () => {
    ranking.style.display = "block";
});

// Fechar ranking
fecharRank.addEventListener("click", () => {
    ranking.style.display = "none";
});
