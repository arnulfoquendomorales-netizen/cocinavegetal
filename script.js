const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const wasOpen = item.classList.contains("active");

    document.querySelectorAll(".faq-item").forEach((faq) => {
      faq.classList.remove("active");
      faq.querySelector("button").setAttribute("aria-expanded", "false");
    });

    if (!wasOpen) {
      item.classList.add("active");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

const carouselSlides = Array.from(document.querySelectorAll(".carousel-slide"));
const carouselDots = Array.from(document.querySelectorAll(".carousel-dots button"));
const carouselPrev = document.querySelector(".carousel-prev");
const carouselNext = document.querySelector(".carousel-next");
let carouselIndex = 0;

function showCarouselSlide(nextIndex) {
  if (!carouselSlides.length) return;
  carouselIndex = (nextIndex + carouselSlides.length) % carouselSlides.length;
  carouselSlides.forEach((slide, index) => slide.classList.toggle("active", index === carouselIndex));
  carouselDots.forEach((dot, index) => dot.classList.toggle("active", index === carouselIndex));
}

carouselPrev?.addEventListener("click", () => showCarouselSlide(carouselIndex - 1));
carouselNext?.addEventListener("click", () => showCarouselSlide(carouselIndex + 1));
carouselDots.forEach((dot, index) => dot.addEventListener("click", () => showCarouselSlide(index)));

if (carouselSlides.length) {
  setInterval(() => showCarouselSlide(carouselIndex + 1), 5000);
}

document.querySelectorAll(".food-image img").forEach((image) => {
  image.addEventListener("error", () => {
    image.style.display = "none";
  });
});
