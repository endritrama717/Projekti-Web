
(() => {

    const carModels = {

        "Alpina": ["B3", "B4", "B5", "B7", "B8", "D3", "D4", "D5", "XB7"],

        "Audi": ["A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8",
            "Q2", "Q3", "Q4", "Q5", "Q7", "Q8", "RS3", "RS4",
            "RS5", "RS6", "RS7", "RS Q8", "TT", "R8", "e-tron"],

        "Bentley": ["Bentayga", "Continental GT", "Flying Spur", "Mulsanne"],

        "BMW": ["Seria 1", "Seria 2", "Seria 3", "Seria 4",
            "Seria 5", "Seria 6", "Seria 7", "Seria 8",
            "X1", "X2", "X3", "X4", "X5", "X6", "X7",
            "M2", "M3", "M4", "M5", "M8", "XM", "Z4",
            "i3", "i4", "i5", "i7", "i8", "iX"],

        "Bugatti": ["Veyron", "Chiron", "Divo", "Bolide", "Tourbillon"],

        "Cadillac": ["ATS", "CTS", "CT4", "CT5", "Escalade", "XT4", "XT5", "XT6"],

        "Dodge": ["Challenger", "Charger", "Durango", "Journey", "Viper"],

        "Ferrari": ["458", "488", "812", "Roma", "Portofino",
            "F8", "SF90", "296", "Purosangue", "LaFerrari"],

        "Fiat": ["500", "500X", "500L", "Panda", "Punto", "Tipo", "Doblo"],

        "Ford": ["Fiesta", "Focus", "Mondeo", "Kuga", "Puma",
            "Mustang", "Ranger", "Explorer", "Edge"],

        "Honda": ["Civic", "Accord", "Jazz", "CR-V", "HR-V"],

        "Hyundai": ["i10", "i20", "i30", "i40", "Tucson",
            "Santa Fe", "Kona", "Ioniq 5", "Ioniq 6"],

        "Jaguar": ["XE", "XF", "XJ", "F-Type", "F-Pace", "E-Pace", "I-Pace"],

        "Jeep": ["Compass", "Renegade", "Cherokee",
            "Grand Cherokee", "Wrangler", "Gladiator"],

        "Kia": ["Picanto", "Rio", "Ceed", "Sportage",
            "Sorento", "Stinger", "Niro", "EV6", "EV9"],

        "Lamborghini": ["Gallardo", "Huracan", "Aventador",
            "Urus", "Revuelto", "Temerario"],

        "Land Rover": ["Defender", "Discovery", "Discovery Sport", "Freelander"],

        "Maserati": ["Ghibli", "Quattroporte", "Levante",
            "Grecale", "GranTurismo", "MC20"],

        "McLaren": ["570S", "600LT", "650S", "720S",
            "750S", "Artura", "GT", "P1", "Senna"],

        "Mercedes-Benz": ["A-Class", "B-Class", "C-Class",
            "E-Class", "S-Class", "G-Class", "CLA", "CLS",
            "CLE", "GLA", "GLB", "GLC", "GLE", "GLS",
            "GLK", "ML", "SL", "SLK", "AMG GT", "V-Class",
            "EQA", "EQB", "EQC", "EQE", "EQS"],

        "Pagani": ["Zonda", "Huayra", "Utopia"],

        "Peugeot": ["108", "208", "308", "508",
            "2008", "3008", "5008", "Partner"],

        "Porsche": ["911", "718", "Boxster", "Cayman",
            "Cayenne", "Macan", "Panamera", "Taycan"],

        "Range Rover": ["Range Rover", "Sport", "Velar", "Evoque"],

        "Renault": ["Clio", "Megane", "Scenic", "Captur",
            "Kadjar", "Austral", "Talisman", "Koleos"],

        "Rolls-Royce": ["Ghost", "Phantom", "Wraith",
            "Dawn", "Cullinan", "Spectre"],

        "Suzuki": ["Swift", "Vitara", "Jimny", "S-Cross", "Ignis"],

        "Tesla": ["Model S", "Model 3", "Model X", "Model Y", "Cybertruck"],

        "Volkswagen": ["Golf", "Golf Plus", "Polo", "Passat",
            "Passat CC", "Arteon", "Jetta", "Tiguan", "Touareg",
            "T-Roc", "T-Cross", "Touran", "Sharan", "Caddy",
            "Scirocco", "ID.3", "ID.4", "ID.5", "ID.7"],

        "Volvo": ["S40", "S60", "S80", "S90",
            "V40", "V60", "V90", "XC40", "XC60", "XC90"]

    };


    const brandSelect = document.getElementById("brand");
    const modelSelect = document.getElementById("model");
    const yearSelect = document.getElementById("year");

    const form = document.getElementById("sellForm");
    const imageInput = document.getElementById("carImage");
    const preview = document.getElementById("imagePreview");
    const message = document.getElementById("sellMessage");
    const publishButton = document.getElementById("publishButton");


    const popularBrands = [
        "Audi", "BMW", "Bugatti", "Ferrari",
        "Lamborghini", "Mercedes-Benz", "Porsche",
        "Range Rover", "Rolls-Royce", "Volkswagen"
    ];


    function addBrandGroup(label, brands) {

        const group = document.createElement("optgroup");

        group.label = label;

        brands.forEach(brand => {
            group.appendChild(new Option(brand, brand));
        });

        brandSelect.appendChild(group);

    }


    addBrandGroup("Markat më të njohura", popularBrands);

    addBrandGroup(
        "Markat e tjera",
        Object.keys(carModels).sort()
    );


    brandSelect.addEventListener("change", function () {

        modelSelect.innerHTML =
            '<option value="">Zgjedh modelin</option>';

        const models = carModels[this.value] || [];

        models.forEach(model => {
            modelSelect.appendChild(new Option(model, model));
        });

        modelSelect.disabled = models.length === 0;

    });


    for (let year = new Date().getFullYear(); year >= 1980; year--) {

        yearSelect.appendChild(
            new Option(String(year), String(year))
        );

    }


    let imageData = "";
    let imageLoading = false;


    imageInput.addEventListener("change", async function () {

        const file = this.files[0];

        imageData = "";
        preview.hidden = true;
        message.textContent = "";

        if (!file) return;

        imageLoading = true;
        publishButton.disabled = true;

        const imageURL = URL.createObjectURL(file);

        try {

            const image = new Image();

            image.src = imageURL;

            await image.decode();

            const canvas = document.createElement("canvas");

            const scale = Math.min(
                1,
                1000 / Math.max(image.width, image.height)
            );

            canvas.width = Math.round(image.width * scale);
            canvas.height = Math.round(image.height * scale);

            const context = canvas.getContext("2d");

            context.drawImage(
                image, 0, 0, canvas.width, canvas.height
            );

            imageData = canvas.toDataURL("image/jpeg", 0.75);

            preview.src = imageData;
            preview.hidden = false;

        } catch (error) {

            message.textContent =
                "Fotografia nuk mund të lexohet.";

            message.style.color = "#f87171";

            imageInput.value = "";

        } finally {

            URL.revokeObjectURL(imageURL);

            imageLoading = false;
            publishButton.disabled = false;

        }

    });


    const value = id =>
        document.getElementById(id).value.trim();


    form.addEventListener("submit", function (event) {

        event.preventDefault();

        if (imageLoading || !imageData) {

            message.textContent =
                "Ju lutem zgjedhni fotografinë e veturës.";

            message.style.color = "#f87171";

            return;

        }


        const newCar = {

            id: Date.now(),

            brand: value("brand"),

            model: value("model"),

            title: value("title"),

            year: Number(value("year")),

            km: Number(value("km")),

            price: Number(value("price")),

            engine: value("engine"),

            power: Number(value("power")),

            fuel: value("fuel"),

            transmission: value("transmission"),

            bodyType: value("bodyType"),

            color: value("color"),

            condition: value("condition"),

            customs: value("customs"),

            location: value("location"),

            phone: value("phone"),

            description: value("description"),

            image: imageData

        };


        try {

            let cars = JSON.parse(
                localStorage.getItem("publishedCars") || "[]"
            );

            if (!Array.isArray(cars)) {
                cars = [];
            }

            cars.push(newCar);

            localStorage.setItem(
                "publishedCars",
                JSON.stringify(cars)
            );

            window.location.href = "cars.html";

        } catch (error) {

            message.textContent =
                "Vetura nuk u ruajt. Kontrollo hapësirën e shfletuesit.";

            message.style.color = "#f87171";

        }

    });

})();
