const cards = document.querySelectorAll(".card");
const grid = document.querySelector(".grid");
const detail = document.querySelector(".detail");

// browsers without view transitions just run the change (no animation)
const transition = (change) =>
  document.startViewTransition ? document.startViewTransition(change) : change();

function openDetail(card) {
  detail.querySelector(".img").style.setProperty("--g", card.querySelector(".img").style.getPropertyValue("--g"));
  detail.querySelector("h1").textContent = card.querySelector("h3").textContent;
  detail.querySelector(".price").textContent = card.querySelector("p").textContent;
  detail.querySelector(".text").textContent = card.dataset.text;
  grid.hidden = true;
  detail.hidden = false;
}

cards.forEach((card) => {
  card.onclick = () => {
    cards.forEach(c => c.classList.remove("on"));
    card.classList.add("on");
    transition(() => openDetail(card));
  };
});

detail.querySelector(".back").onclick = () => {
  transition(() => {
    detail.hidden = true;
    grid.hidden = false;
  });
};

let sorted = false;
sortBtn.onclick = () => {
  cards.forEach(c => c.classList.remove("on"));
  sorted = !sorted;
  const list = [...cards].sort((a, b) => sorted ? a.dataset.price - b.dataset.price : 0);
  transition(() => list.forEach((c) => grid.append(c)));
};

let cheap = false;
cheapBtn.onclick = () => {
  cards.forEach(c => c.classList.remove("on"));
  cheap = !cheap;
  cheapBtn.textContent = cheap ? "Show all" : "Under $200";
  transition(() => cards.forEach((c) => { c.hidden = cheap && c.dataset.price > 200; }));
};
