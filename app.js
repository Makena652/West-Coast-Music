
const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");

function chooseCategory(event) {
    const clicked = event.target;
  for (const card of cards) {
    if (clicked.dataset.category === "all" || card.dataset.category === clicked.dataset.category) {
        card.classList.remove("hidden");
    } else {
        card.classList.add("hidden");
    }
}
}

for (const button of filterButtons) {
    button.addEventListener("click", chooseCategory);
}