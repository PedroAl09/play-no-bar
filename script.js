const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    const front = card.querySelector(".front");
    const button = card.querySelector(".unflip");

    front.addEventListener("click", () => {
        card.classList.add("flipped");
    });

    button.addEventListener("click", (event) => {
        event.stopPropagation();
        card.classList.remove("flipped");
    });

});