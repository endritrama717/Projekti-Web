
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
            
            ...Object.fromEntries(
    Array.from(
        document.querySelectorAll("#sellExtraFields select")
    ).map(field => [field.name, field.value])
),

equipment: Array.from(
    document.querySelectorAll(
        '#sellExtraFields input[type="checkbox"]:checked'
    )
).map(field => field.value),

            id: Date.now(),

            brand: value("brand"),

            model: value("model"),
            
            variant: value("variant"),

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

(() => {

    const variants = {

        "Mercedes-Benz": {
            "A-Class": ["A 140", "A 150", "A 160", "A 170", "A 180", "A 190", "A 200", "A 220", "A 250", "A 35 AMG", "A 45 AMG", "A 45 S AMG"],

            "B-Class": ["B 150", "B 160", "B 170", "B 180", "B 200", "B 220", "B 250"],

            "C-Class": ["C 160", "C 180", "C 200", "C 220", "C 230", "C 240", "C 250", "C 270", "C 280", "C 300", "C 320", "C 350", "C 400", "C 450", "C 32 AMG", "C 43 AMG", "C 55 AMG", "C 63 AMG", "C 63 S AMG"],

            "E-Class": ["E 200", "E 220", "E 230", "E 240", "E 250", "E 260", "E 270", "E 280", "E 290", "E 300", "E 320", "E 350", "E 400", "E 420", "E 430", "E 450", "E 500", "E 43 AMG", "E 50 AMG", "E 53 AMG", "E 55 AMG", "E 60 AMG", "E 63 AMG", "E 63 S AMG"],

            "S-Class": ["S 280", "S 300", "S 320", "S 350", "S 400", "S 420", "S 430", "S 450", "S 500", "S 550", "S 560", "S 580", "S 600", "S 63 AMG", "S 65 AMG", "S 680"],

            "G-Class": ["G 230", "G 240", "G 250", "G 270", "G 280", "G 290", "G 300", "G 320", "G 350", "G 400", "G 450", "G 500", "G 550", "G 55 AMG", "G 63 AMG", "G 65 AMG", "G 580"],

            "CLA": ["CLA 180", "CLA 200", "CLA 220", "CLA 250", "CLA 35 AMG", "CLA 45 AMG"],

            "CLS": ["CLS 220", "CLS 250", "CLS 300", "CLS 320", "CLS 350", "CLS 400", "CLS 450", "CLS 500", "CLS 53 AMG", "CLS 55 AMG", "CLS 63 AMG"],

            "CLE": ["CLE 200", "CLE 220", "CLE 300", "CLE 450", "CLE 53 AMG"],

            "GLA": ["GLA 180", "GLA 200", "GLA 220", "GLA 250", "GLA 35 AMG", "GLA 45 AMG"],

            "GLB": ["GLB 180", "GLB 200", "GLB 220", "GLB 250", "GLB 35 AMG"],

            "GLC": ["GLC 200", "GLC 220", "GLC 250", "GLC 300", "GLC 350", "GLC 400", "GLC 43 AMG", "GLC 63 AMG"],

            "GLE": ["GLE 250", "GLE 300", "GLE 350", "GLE 400", "GLE 450", "GLE 500", "GLE 580", "GLE 43 AMG", "GLE 53 AMG", "GLE 63 AMG"],

            "GLS": ["GLS 350", "GLS 400", "GLS 450", "GLS 500", "GLS 580", "GLS 600 Maybach", "GLS 63 AMG"],

            "ML": ["ML 230", "ML 270", "ML 280", "ML 320", "ML 350", "ML 400", "ML 420", "ML 500", "ML 55 AMG", "ML 63 AMG"],

            "GLK": ["GLK 200", "GLK 220", "GLK 250", "GLK 280", "GLK 300", "GLK 320", "GLK 350"],

            "SL": ["SL 280", "SL 300", "SL 350", "SL 400", "SL 450", "SL 500", "SL 600", "SL 55 AMG", "SL 63 AMG", "SL 65 AMG"],

            "V-Class": ["V 200", "V 220", "V 250", "V 300"],

            "AMG GT": ["GT", "GT S", "GT C", "GT R", "GT Black Series", "GT 43", "GT 53", "GT 63", "GT 63 S"]
        },


        "BMW": {
            "Seria 1": ["114i", "116d", "116i", "118d", "118i", "120d", "120i", "123d", "125d", "125i", "128ti", "M135i", "M140i"],

            "Seria 2": ["216d", "218d", "218i", "220d", "220i", "225d", "225i", "228i", "230i", "M235i", "M240i", "M2"],

            "Seria 3": ["316d", "316i", "318d", "318i", "320d", "320i", "325d", "325i", "328i", "330d", "330i", "330e", "335d", "335i", "340i", "M340d", "M340i", "M3"],

            "Seria 4": ["418d", "420d", "420i", "425d", "428i", "430d", "430i", "435d", "435i", "440i", "M440d", "M440i", "M4"],

            "Seria 5": ["518d", "520d", "520i", "523i", "525d", "525i", "528i", "530d", "530i", "530e", "535d", "535i", "540d", "540i", "545e", "550i", "M550d", "M550i", "M5"],

            "Seria 6": ["630d", "630i", "635d", "640d", "640i", "645Ci", "650i", "M6"],

            "Seria 7": ["725d", "728i", "730d", "730i", "735i", "740d", "740i", "740e", "745e", "750d", "750i", "750e", "760i", "M760Li"],

            "Seria 8": ["840d", "840i", "M850i", "M8"],

            "X1": ["16d", "18d", "18i", "20d", "20i", "23d", "25d", "25e", "30e", "M35i"],

            "X2": ["18d", "18i", "20d", "20i", "25e", "M35i"],

            "X3": ["18d", "20d", "20i", "25d", "28i", "30d", "30i", "30e", "35d", "M40d", "M40i", "X3 M"],

            "X4": ["20d", "20i", "30d", "30i", "35d", "M40d", "M40i", "X4 M"],

            "X5": ["25d", "30d", "35d", "35i", "40d", "40i", "40e", "45e", "50i", "50e", "M50d", "M50i", "M60i", "X5 M"],

            "X6": ["30d", "35d", "35i", "40d", "40i", "50i", "M50d", "M50i", "M60i", "X6 M"],

            "X7": ["30d", "40d", "40i", "50i", "M50d", "M50i", "M60i"]
        },


        "Audi": {
            "A1": ["1.0 TFSI", "1.2 TFSI", "1.4 TFSI", "1.6 TDI", "2.0 TDI", "25 TFSI", "30 TFSI", "35 TFSI", "40 TFSI", "S1"],

            "A3": ["1.4 TFSI", "1.5 TFSI", "1.6 TDI", "1.8 TFSI", "1.9 TDI", "2.0 TDI", "2.0 TFSI", "30 TDI", "35 TDI", "40 TFSI", "S3", "RS3"],

            "A4": ["1.6", "1.8 TFSI", "1.9 TDI", "2.0 TDI", "2.0 TFSI", "2.5 TDI", "2.7 TDI", "3.0 TDI", "30 TDI", "35 TDI", "40 TDI", "45 TFSI", "S4", "RS4"],

            "A5": ["1.8 TFSI", "2.0 TDI", "2.0 TFSI", "2.7 TDI", "3.0 TDI", "3.0 TFSI", "35 TDI", "40 TDI", "45 TFSI", "S5", "RS5"],

            "A6": ["1.8 TFSI", "1.9 TDI", "2.0 TDI", "2.0 TFSI", "2.4", "2.5 TDI", "2.7 TDI", "3.0 TDI", "3.0 TFSI", "35 TDI", "40 TDI", "45 TDI", "50 TDI", "55 TFSI", "S6", "RS6"],

            "A7": ["2.0 TDI", "3.0 TDI", "3.0 TFSI", "40 TDI", "45 TDI", "50 TDI", "55 TFSI", "S7", "RS7"],

            "A8": ["3.0 TDI", "3.0 TFSI", "4.0 TDI", "4.0 TFSI", "4.2 TDI", "6.0 W12", "50 TDI", "55 TFSI", "60 TFSI", "S8"],

            "Q3": ["1.4 TFSI", "1.5 TFSI", "2.0 TDI", "2.0 TFSI", "35 TDI", "40 TDI", "45 TFSI", "RS Q3"],

            "Q5": ["2.0 TDI", "2.0 TFSI", "3.0 TDI", "35 TDI", "40 TDI", "45 TFSI", "50 TFSI e", "SQ5"],

            "Q7": ["3.0 TDI", "3.0 TFSI", "4.2 TDI", "6.0 V12 TDI", "45 TDI", "50 TDI", "55 TFSI", "60 TFSI e", "SQ7"],

            "Q8": ["45 TDI", "50 TDI", "55 TFSI", "60 TFSI e", "SQ8", "RS Q8"]
        },


        "Volkswagen": {
            "Golf": ["1.0 TSI", "1.2 TSI", "1.4 TSI", "1.5 TSI", "1.6 TDI", "1.8 TSI", "1.9 TDI", "2.0 TDI", "2.0 TSI", "GTI", "GTD", "GTE", "R", "R32", "e-Golf"],

            "Passat": ["1.4 TSI", "1.5 TSI", "1.6 TDI", "1.8 TSI", "1.9 TDI", "2.0 TDI", "2.0 TSI", "2.5 TDI", "GTE", "eHybrid", "R36"],

            "Polo": ["1.0 MPI", "1.0 TSI", "1.2 TSI", "1.4 TDI", "1.6 TDI", "1.9 TDI", "GTI"],

            "Tiguan": ["1.4 TSI", "1.5 TSI", "2.0 TDI", "2.0 TSI", "eHybrid", "R"],

            "Touareg": ["2.5 TDI", "3.0 V6 TDI", "3.0 V6 TSI", "4.2 V8 TDI", "5.0 V10 TDI", "R", "eHybrid"],

            "Arteon": ["1.5 TSI", "2.0 TDI", "2.0 TSI", "eHybrid", "R"]
        },


        "Porsche": {
            "911": ["Carrera", "Carrera S", "Carrera 4", "Carrera 4S", "Carrera GTS", "Targa", "Turbo", "Turbo S", "GT2 RS", "GT3", "GT3 RS", "Dakar"],
            "Cayenne": ["Diesel", "S Diesel", "S", "GTS", "Turbo", "Turbo S", "E-Hybrid", "Turbo GT"],
            "Macan": ["Macan", "S", "GTS", "Turbo", "4", "4S"],
            "Panamera": ["Panamera", "4", "4S", "GTS", "Turbo", "Turbo S", "E-Hybrid"],
            "Taycan": ["Taycan", "4", "4S", "GTS", "Turbo", "Turbo S", "Turbo GT"]
        },


        "Range Rover": {
            "Range Rover": ["TDV6", "SDV6", "TDV8", "SDV8", "D300", "D350", "P400", "P530", "P550e", "Autobiography", "SV"],
            "Sport": ["TDV6", "SDV6", "SDV8", "D300", "D350", "P400", "P510e", "SVR", "SV"],
            "Velar": ["D180", "D200", "D240", "D300", "P250", "P400", "P400e"],
            "Evoque": ["D150", "D165", "D180", "D200", "P200", "P250", "P300e"]
        },


        "Ferrari": {
            "458": ["Italia", "Spider", "Speciale", "Speciale A"],
            "488": ["GTB", "Spider", "Pista", "Pista Spider"],
            "812": ["Superfast", "GTS", "Competizione"],
            "Roma": ["Coupe", "Spider"],
            "F8": ["Tributo", "Spider"],
            "SF90": ["Stradale", "Spider", "XX Stradale", "XX Spider"],
            "296": ["GTB", "GTS"]
        },


        "Lamborghini": {
            "Gallardo": ["LP 550", "LP 560", "LP 570", "Superleggera", "Spyder"],
            "Huracan": ["LP 580", "LP 610", "EVO", "Performante", "STO", "Tecnica", "Sterrato", "Spyder"],
            "Aventador": ["LP 700", "LP 720", "SV", "SVJ", "S", "Ultimae"],
            "Urus": ["Urus", "S", "Performante", "SE"]
        },


        "Rolls-Royce": {
            "Ghost": ["Standard", "Extended", "Black Badge"],
            "Phantom": ["Standard", "Extended", "Coupe", "Drophead Coupe"],
            "Cullinan": ["Standard", "Black Badge"],
            "Wraith": ["Standard", "Black Badge"],
            "Dawn": ["Standard", "Black Badge"],
            "Spectre": ["Standard", "Black Badge"]
        },


        "Bugatti": {
            "Veyron": ["16.4", "Grand Sport", "Super Sport", "Grand Sport Vitesse"],
            "Chiron": ["Standard", "Sport", "Pur Sport", "Super Sport", "Super Sport 300+"]
        },


        "Volvo": {
            "XC60": ["D3", "D4", "D5", "T5", "T6", "T8", "B4", "B5", "B6"],
            "XC90": ["D4", "D5", "T5", "T6", "T8", "B5", "B6"],
            "S60": ["D3", "D4", "D5", "T4", "T5", "T6", "T8"],
            "V60": ["D3", "D4", "D5", "T5", "T6", "T8", "B4", "B5"]
        },


        "Tesla": {
            "Model 3": ["Standard Range", "Rear-Wheel Drive", "Long Range", "Performance"],
            "Model Y": ["Rear-Wheel Drive", "Long Range", "Performance"],
            "Model S": ["75", "85", "90D", "100D", "Long Range", "Performance", "Plaid"],
            "Model X": ["75D", "90D", "100D", "Long Range", "Performance", "Plaid"]
        },


        "Bentley": {
            "Bentayga": ["V8", "W12", "Diesel", "Hybrid", "Speed", "EWB"],
            "Continental GT": ["V8", "W12", "Speed", "Mulliner"],
            "Flying Spur": ["V8", "W12", "Hybrid", "Speed", "Mulliner"]
        },


        "Land Rover": {
            "Defender": ["90", "110", "130", "D200", "D250", "D300", "P400", "P525", "OCTA"],
            "Discovery": ["TDV6", "SDV6", "D250", "D300", "P300", "P360"],
            "Discovery Sport": ["D150", "D180", "D200", "P200", "P250", "P300e"]
        },


        "Kia": {
            "Sportage": ["1.6 GDI", "1.6 T-GDI", "1.6 CRDi", "1.7 CRDi", "2.0 CRDi", "Hybrid", "Plug-in Hybrid"],
            "Sorento": ["2.2 CRDi", "2.5 CRDi", "Hybrid", "Plug-in Hybrid"],
            "Ceed": ["1.0 T-GDI", "1.4 T-GDI", "1.5 T-GDI", "1.6 CRDi", "GT"]
        },


        "Hyundai": {
            "Tucson": ["1.6 GDI", "1.6 T-GDI", "1.6 CRDi", "1.7 CRDi", "2.0 CRDi", "Hybrid", "Plug-in Hybrid"],
            "Santa Fe": ["2.0 CRDi", "2.2 CRDi", "Hybrid", "Plug-in Hybrid"],
            "i30": ["1.0 T-GDI", "1.4 T-GDI", "1.5 T-GDI", "1.6 CRDi", "N"]
        },


        "Renault": {
            "Clio": ["0.9 TCe", "1.0 TCe", "1.2 TCe", "1.5 dCi", "E-Tech Hybrid", "RS"],
            "Megane": ["1.2 TCe", "1.3 TCe", "1.5 dCi", "1.6 dCi", "1.7 Blue dCi", "GT", "RS"],
            "Captur": ["0.9 TCe", "1.0 TCe", "1.3 TCe", "1.5 dCi", "E-Tech Hybrid"]
        },


        "Ford": {
            "Focus": ["1.0 EcoBoost", "1.5 EcoBoost", "1.5 TDCi", "1.6 TDCi", "2.0 TDCi", "ST", "RS"],
            "Mustang": ["2.3 EcoBoost", "5.0 GT", "Mach 1", "Dark Horse", "Shelby GT350", "Shelby GT500"],
            "Ranger": ["2.0 EcoBlue", "2.2 TDCi", "3.2 TDCi", "3.0 V6", "Raptor"]
        },


        "Peugeot": {
            "208": ["1.2 PureTech", "1.4 HDi", "1.5 BlueHDi", "1.6 BlueHDi", "GTI", "e-208"],
            "308": ["1.2 PureTech", "1.5 BlueHDi", "1.6 HDi", "2.0 BlueHDi", "Hybrid", "GTI"],
            "3008": ["1.2 PureTech", "1.5 BlueHDi", "1.6 BlueHDi", "2.0 BlueHDi", "Hybrid"]
        },


        "Honda": {
            "Civic": ["1.0 VTEC", "1.5 VTEC", "1.6 i-DTEC", "1.8 i-VTEC", "2.0 e:HEV", "Type R"],
            "CR-V": ["1.5 VTEC", "1.6 i-DTEC", "2.0 Hybrid", "2.2 i-DTEC"]
        },


        "Jeep": {
            "Grand Cherokee": ["3.0 CRD", "3.6 V6", "5.7 HEMI", "6.4 SRT", "Trackhawk", "4xe"],
            "Wrangler": ["2.0 Turbo", "2.2 CRD", "2.8 CRD", "3.6 V6", "Rubicon", "Sahara", "4xe"],
            "Compass": ["1.3 Turbo", "1.6 MultiJet", "2.0 MultiJet", "4xe"]
        },


        "Dodge": {
            "Challenger": ["SXT", "GT", "R/T", "Scat Pack", "SRT 392", "Hellcat", "Redeye", "Demon"],
            "Charger": ["SXT", "GT", "R/T", "Scat Pack", "SRT 392", "Hellcat", "Redeye"]
        },


        "Cadillac": {
            "Escalade": ["Luxury", "Premium Luxury", "Sport", "Platinum", "V-Series"],
            "CT5": ["Luxury", "Premium Luxury", "Sport", "V-Series", "Blackwing"]
        },


        "Jaguar": {
            "F-Pace": ["D180", "D200", "D300", "P250", "P400", "P400e", "SVR"],
            "F-Type": ["2.0", "3.0 V6", "5.0 V8", "R", "SVR"]
        },


        "Alpina": {
            "B3": ["Sedan", "Touring", "S", "GT"],
            "B5": ["Sedan", "Touring", "GT"],
            "B7": ["Bi-Turbo", "xDrive"]
        },


        "Fiat": {
            "500": ["1.2", "0.9 TwinAir", "1.0 Hybrid", "Electric"],
            "Panda": ["1.2", "0.9 TwinAir", "1.0 Hybrid", "4x4"],
            "Tipo": ["1.4", "1.0 Turbo", "1.3 MultiJet", "1.6 MultiJet", "Hybrid"]
        },


        "Maserati": {
            "Ghibli": ["Diesel", "S", "S Q4", "GT", "Modena", "Trofeo"],
            "Levante": ["Diesel", "S", "GTS", "Trofeo", "GT", "Modena"],
            "Grecale": ["GT", "Modena", "Trofeo", "Folgore"]
        },


        "McLaren": {
            "720S": ["Coupe", "Spider"],
            "750S": ["Coupe", "Spider"],
            "Artura": ["Coupe", "Spider"],
            "570S": ["Coupe", "Spider"]
        },


        "Pagani": {
            "Zonda": ["C12", "S", "F", "Cinque", "R", "Revolucion"],
            "Huayra": ["Coupe", "Roadster", "BC", "Roadster BC", "R"],
            "Utopia": ["Coupe", "Roadster"]
        },


        "Suzuki": {
            "Swift": ["1.2 Dualjet", "1.2 Hybrid", "1.0 Boosterjet", "Sport"],
            "Vitara": ["1.4 Boosterjet", "1.6", "Hybrid", "AllGrip"],
            "Jimny": ["1.3", "1.5", "4x4"]
        }

    };


    const brand = document.getElementById("brand");
    const model = document.getElementById("model");
    const variant = document.getElementById("variant");


    function updateVariants() {

        variant.innerHTML =
            '<option value="">Zgjedh variantin</option>';

        const options =
            variants[brand.value]?.[model.value] || [];

        options.forEach(item => {

            variant.appendChild(
                new Option(item, item)
            );

        });

        if (model.value) {
            variant.appendChild(
                new Option("Variant tjetër", "Tjetër")
            );
        }

        variant.disabled = !model.value;

    }


    brand.addEventListener("change", updateVariants);

    model.addEventListener("change", updateVariants);

    updateVariants();

})();

