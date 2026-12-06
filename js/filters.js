
(() => {

    const categories = {

        "Eksterieri": [
            "Panoramë",
            "Kulm me hapje",
            "Drita LED",
            "Matrix LED",
            "Xenon",
            "Bi-Xenon",
            "Laser",
            "Drita adaptive",
            "Drita ditore LED",
            "Drita mjegulle",
            "Fellne alumini",
            "Xhama të errësuar",
            "Pasqyra elektrike",
            "Pasqyra me palosje",
            "Bagazh elektrik",
            "Paketë sportive",
            "Suspension sportiv",
            "Suspension me ajër",
            "Goma vere",
            "Goma dimri",
            "Goma për të gjitha sezonet",
            "Grep për rimorkio"
        ],

        "Interieri dhe komoditeti": [
            "Interier lëkure",
            "Interier Alcantara",
            "Ulëse sportive",
            "Ulëse elektrike",
            "Ulëse me ngrohje",
            "Ulëse me ventilim",
            "Ulëse me masazh",
            "Ulëse me memorie",
            "Ulëse mbrapa me ngrohje",
            "Timon multifunksional",
            "Timon me ngrohje",
            "Timon lëkure",
            "Ndërrim shpejtësish në timon",
            "Ambient Light",
            "Klimë automatike",
            "Klimë me dy zona",
            "Klimë me katër zona",
            "Xhama elektrikë",
            "Keyless Go",
            "Ngrohje e pavarur",
            "Xham përpara me ngrohje"
        ],

        "Multimedia dhe teknologjia": [
            "Apple CarPlay",
            "Android Auto",
            "Bluetooth",
            "Navigacion",
            "Digital Cockpit",
            "Head-up Display",
            "Touchscreen",
            "USB",
            "Radio DAB",
            "Wi-Fi",
            "Karikim pa kabllo",
            "Sistem premium audio",
            "Komandim me zë",
            "Kompjuter bordi",
            "TV"
        ],

        "Siguria dhe asistenca": [
            "ABS",
            "ESP",
            "ISOFIX",
            "Alarm",
            "Tempomat",
            "Tempomat adaptiv",
            "Lane Assist",
            "Blind Spot Assist",
            "Night Vision",
            "Kamerë 360°",
            "Kamerë mbrapa",
            "Sensorë parkimi para",
            "Sensorë parkimi mbrapa",
            "Parkim automatik",
            "Sensor shiu",
            "Sensor drite",
            "Start-Stop",
            "Frenim emergjent",
            "Asistencë në nisje përpjetë",
            "Njohje e shenjave të trafikut",
            "Monitorim i presionit të gomave",
            "Paralajmërim për lodhje",
            "Kontroll i tërheqjes",
            "Mbyllje qendrore",
            "Immobilizer"
        ],

        "Gjendja dhe mirëmbajtja": [
            "Pa aksident",
            "Libër servisi",
            "Servis i kryer",
            "Garancion",
            "Jo duhanpirës",
            "Kontroll teknik valid"
        ]

    };

    const technicalFields = [

        {
            name: "driveType",
            label: "Tërheqja",
            options: ["4x4", "Para", "Prapa"]
        },

        {
            name: "cylinders",
            label: "Numri i cilindrave",
            options: ["3", "4", "5", "6", "8", "10", "12", "16"]
        },

        {
            name: "emission",
            label: "Standardi Euro",
            options: ["Euro 3", "Euro 4", "Euro 5", "Euro 6", "Euro 6d"]
        },

        {
            name: "doors",
            label: "Numri i dyerve",
            options: ["2/3", "4/5", "6+"]
        },

        {
            name: "seats",
            label: "Numri i ulëseve",
            options: ["2", "4", "5", "6", "7", "8", "9"]
        },

        {
            name: "owners",
            label: "Pronarët e mëparshëm",
            options: ["0", "1", "2", "3", "4+"]
        },

        {
            name: "interiorMaterial",
            label: "Materiali i interierit",
            options: [
                "Lëkurë",
                "Gjysmë lëkurë",
                "Alcantara",
                "Tekstil",
                "Tjetër"
            ]
        },

        {
            name: "interiorColor",
            label: "Ngjyra e interierit",
            options: [
                "E zezë",
                "Bezhë",
                "Kafe",
                "Hiri",
                "E kuqe",
                "E kaltër",
                "Tjetër"
            ]
        },

        {
            name: "sellerType",
            label: "Lloji i shitësit",
            options: ["Privat", "AutoSallon", "Kompani"]
        }

    ];


    const container =
        document.getElementById("extraFilterFields") ||
        document.getElementById("sellExtraFields");

    if (!container) return;


    const technical = document.createElement("div");

    technical.className = "filter-category";

    technical.innerHTML = `
        <h3>Të dhënat teknike</h3>
        <div class="filter-options"></div>
    `;

    const technicalGrid =
        technical.querySelector(".filter-options");


    technicalFields.forEach(field => {

        const wrapper = document.createElement("div");

        wrapper.className = "search-field";

        const label = document.createElement("label");

        label.textContent = field.label;

        const select = document.createElement("select");

        select.name = field.name;

        select.appendChild(
            new Option("Pa përzgjedhje", "")
        );

        field.options.forEach(option => {
            select.appendChild(new Option(option, option));
        });

        wrapper.appendChild(label);
        wrapper.appendChild(select);

        technicalGrid.appendChild(wrapper);

    });

    container.appendChild(technical);


    Object.entries(categories).forEach(([category, options]) => {

        const section = document.createElement("div");

        section.className = "filter-category";

        const heading = document.createElement("h3");

        heading.textContent = category;

        const grid = document.createElement("div");

        grid.className = "filter-options";


        options.forEach(option => {

            const label = document.createElement("label");

            label.className = "filter-check";

            const input = document.createElement("input");

            input.type = "checkbox";
            input.name = "equipment";
            input.value = option;

            label.appendChild(input);

            label.appendChild(
                document.createTextNode(option)
            );

            grid.appendChild(label);

        });

        section.appendChild(heading);
        section.appendChild(grid);

        container.appendChild(section);

    });

})();

(() => {

    const colors = {
        "Bezhë": "#d6b47e",
        "E kaltër": "#3267d6",
        "Kafe": "#80551d",
        "E verdhë": "#f5d000",
        "Ari": "#c5a342",
        "E gjelbër": "#79b63a",
        "Hiri": "#a0a0a0",
        "Portokalli": "#ff812c",
        "E kuqe": "#ed393f",
        "E zezë": "#252525",
        "E argjendtë": "#cbd5df",
        "Vjollcë": "#8b5cf6",
        "E bardhë": "#ffffff",
        "Tjetër": "linear-gradient(90deg, red, yellow, blue)"
    };

   
const vehicleIcons = {
    "Sedan": "M5 29 L9 22 L21 20 L31 10 L51 10 L65 22 L74 25 L77 34 L5 34 Z",

    "SUV": "M5 32 L8 17 L19 9 L57 9 L69 19 L77 25 L77 35 L5 35 Z",

    "Hatchback": "M5 32 L8 19 L18 11 L46 11 L60 23 L73 26 L77 34 L5 34 Z",

    "Coupe": "M5 32 L12 24 L24 19 Q35 5 51 14 L64 24 L75 27 L77 34 L5 34 Z",

    "Karavan": "M5 32 L8 13 L49 13 L63 23 L74 25 L77 34 L5 34 Z",

    "Cabriolet": "M5 32 L10 24 L35 23 L44 13 L48 13 L43 24 L69 24 L77 29 L77 34 L5 34 Z",

    "Pickup": "M5 19 L30 19 L30 10 L49 10 L60 23 L74 25 L77 35 L5 35 Z",

    "Minivan": "M5 34 L5 12 Q5 7 12 7 L49 7 L64 20 L75 24 L77 35 L5 35 Z"
};


    function createChoices(select, items, isColor) {

        if (!select) return;

        const wrapper = document.createElement("div");

        wrapper.className = isColor
            ? "color-choices"
            : "vehicle-choices";

        Object.entries(items).forEach(([name, appearance]) => {

            const exists = Array.from(select.options)
                .some(option => option.value === name);

            if (!exists) {
                select.appendChild(new Option(name, name));
            }

            const button = document.createElement("button");

            button.type = "button";
            button.className = "visual-choice";
            button.setAttribute("aria-pressed", "false");

            const symbol = document.createElement("span");

            if (isColor) {
                symbol.className = "color-square";
                symbol.style.background = appearance;
            } else {
                symbol.className = "vehicle-symbol";
                
symbol.innerHTML = `
    <svg viewBox="0 0 82 45"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linejoin="round">

        <path d="${appearance}"/>

        <path d="M16 23 H58"
            stroke-width="1.5"/>

        <circle cx="20" cy="34" r="7"
            fill="#1b2432"/>

        <circle cx="63" cy="34" r="7"
            fill="#1b2432"/>

    </svg>
`;

            }

            const text = document.createElement("span");
            text.textContent = name;

            button.append(symbol, text);

            button.addEventListener("click", () => {

                select.value = select.value === name
                    ? ""
                    : name;

                select.dispatchEvent(new Event("change"));

            });

            wrapper.appendChild(button);

            function update() {

                const active = select.value === name;

                button.classList.toggle("selected", active);

                button.setAttribute(
                    "aria-pressed", String(active)
                );

            }

            select.addEventListener("change", update);

            if (select.form) {
                select.form.addEventListener("reset", () => {
                    setTimeout(update, 0);
                });
            }

            update();

        });

        select.hidden = true;

        select.after(wrapper);

    }


    

    const sellColor = document.getElementById("color");

    if (sellColor) {

        Object.keys(colors).forEach(name => {

            if (!Array.from(sellColor.options)
                .some(option => option.value === name)) {

                sellColor.appendChild(new Option(name, name));

            }

        });

    }


    

    createChoices(
        document.getElementById("colorSearch"),
        colors,
        true
    );

    createChoices(
        document.getElementById("bodySearch"),
        vehicleIcons,
        false
    );


    const interiorColors = {};

    [
        "Bezhë", "E zezë", "E kaltër",
        "Kafe", "Hiri", "E kuqe", "Tjetër"

    ].forEach(name => {
        interiorColors[name] = colors[name];
    });


    createChoices(
        document.querySelector(
            '#advancedFilters select[name="interiorColor"]'
        ),
        interiorColors,
        true
    );


    const modalReset =
        document.getElementById("resetModalFilters");

    if (modalReset) {

        modalReset.addEventListener("click", () => {

            setTimeout(() => {

                document.querySelectorAll(
                    "#advancedFilters select"
                ).forEach(select => {

                    select.dispatchEvent(
                        new Event("change")
                    );

                });

            }, 0);

        });

    }

})();

(() => {

    const categories = document.querySelectorAll(
        "#advancedFilters .filter-category"
    );

    categories.forEach(category => {

        const heading = category.querySelector("h3");
        const content = category.querySelector(".filter-options");

        if (!heading || !content) return;

        const button = document.createElement("button");

        button.type = "button";
        button.className = "category-toggle";

        button.innerHTML = `
            <span>${heading.textContent}</span>

            <svg viewBox="0 0 24 24"
                width="22" height="22"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round">

                <path d="m6 9 6 6 6-6"/>

            </svg>
        `;

        heading.replaceWith(button);

        content.hidden = true;

        button.setAttribute("aria-expanded", "false");

        button.addEventListener("click", () => {

            content.hidden = !content.hidden;

            category.classList.toggle(
                "category-open",
                !content.hidden
            );

            button.setAttribute(
                "aria-expanded",
                String(!content.hidden)
            );

        });

    });

})();

