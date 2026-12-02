


const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    // Ndërrimi i ikonës së menusë
    if (navLinks.classList.contains("show")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }
});




const searchForm = document.getElementById("searchForm");

searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const carName = document.getElementById("carSearch").value.trim();
    const maxPrice = document.getElementById("priceSearch").value;
    const fuel = document.getElementById("fuelSearch").value;

    // Përgatitja e parametrave të kërkimit
    const searchParams = new URLSearchParams();

    if (carName !== "") {
        searchParams.set("q", carName);
    }

    if (maxPrice !== "") {
        searchParams.set("price", maxPrice);
    }

    if (fuel !== "") {
        searchParams.set("fuel", fuel);
    }

    // Kalimi në faqen e veturave me parametrat e kërkimit
    window.location.href = "cars.html?" + searchParams.toString();
});




const favoriteButtons = document.querySelectorAll(".favorite-btn");

favoriteButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (button.classList.contains("favorited")) {
            button.classList.remove("favorited");
            button.textContent = "♡";
        } else {
            button.classList.add("favorited");
            button.textContent = "♥";
        }

    });

});
