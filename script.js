const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const navMenu = document.getElementById("navMenu");

mobileMenuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
  mobileMenuToggle.classList.toggle("active");
});

const cardList = document.querySelector(".card-list");
const prevBtn = document.querySelector(".prev-slider");
const nextBtn = document.querySelector(".next-slider");

prevBtn.style.display = "none";

nextBtn.addEventListener("click", () => {
  cardList.scrollBy({ left: 380, behavior: "smooth" });
});

prevBtn.addEventListener("click", () => {
  cardList.scrollBy({ left: -380, behavior: "smooth" });
});

cardList.addEventListener("scroll", () => {
  // total size/width with scroll - with visible
  const maxScrollLeft = cardList.scrollWidth - cardList.clientWidth;
  prevBtn.style.display = cardList.scrollLeft > 0 ? "block" : "none";
  nextBtn.style.display = cardList.scrollLeft < maxScrollLeft - 10 ? "block" : "none";
});

const pillarItems = document.querySelectorAll(".pillar-categories-child");

pillarItems.forEach((pillar) => {
  pillar.addEventListener("click", () => {
    // remove from previous
    pillarItems.forEach((p) => p.classList.remove("active-pillar"));
    pillar.classList.toggle("active-pillar");
  });
});
