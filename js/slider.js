
const slides = document.querySelectorAll(".slide");
const nextButton = document.getElementById("nextSlide");
const prevButton = document.getElementById("prevSlide");
const dotsContainer = document.getElementById("sliderDots");

let currentSlide = 0;


slides.forEach((slide, index) => {
    const dot = document.createElement("button");

    dot.classList.add("slider-dot");

    dot.setAttribute("aria-label", `Shko te slide ${index + 1}`);

    if (index === 0) {
        dot.classList.add("active");
    }

    dot.addEventListener("click", () => {
        showSlide(index);
    });

    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".slider-dot");


function showSlide(index) {

    slides[currentSlide].classList.remove("active");
    dots[currentSlide].classList.remove("active");

    currentSlide = index;

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
}


nextButton.addEventListener("click", () => {

    let nextIndex = currentSlide + 1;

    if (nextIndex >= slides.length) {
        nextIndex = 0;
    }

    showSlide(nextIndex);
});


prevButton.addEventListener("click", () => {

    let prevIndex = currentSlide - 1;

    if (prevIndex < 0) {
        prevIndex = slides.length - 1;
    }

    showSlide(prevIndex);
});
