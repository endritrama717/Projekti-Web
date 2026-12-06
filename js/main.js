


const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    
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

   
    window.location.href = "cars.html?" + searchParams.toString();
});

const favoriteButtons = document.querySelectorAll(".favorite-btn");

favoriteButtons.forEach(button => {
    const carCard = button.closest(".car-card");
    if (!carCard) return;

    const carName = carCard.querySelector("h3")?.textContent.trim();

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorites.some(car => car.name === carName)) {
        button.classList.add("favorited");
        button.textContent = "♥";
    }

    button.addEventListener("click", () => {
        const car = {
            name: carName,
            image: carCard.querySelector(".car-image img")?.getAttribute("src"),
            price: carCard.querySelector(".car-price")?.textContent.trim()
        };

        let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

        const exists = favorites.some(item => item.name === car.name);

        if (exists) {
            favorites = favorites.filter(item => item.name !== car.name);
            button.classList.remove("favorited");
            button.textContent = "♡";
        } else {
            favorites.push(car);
            button.classList.add("favorited");
            button.textContent = "♥";
        }

        localStorage.setItem("favorites", JSON.stringify(favorites));
    });
});


