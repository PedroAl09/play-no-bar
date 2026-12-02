const cards = document.querySelectorAll("section > div > article");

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