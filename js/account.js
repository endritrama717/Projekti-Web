
document.addEventListener("DOMContentLoaded", function () {

    const currentUser = JSON.parse(
        localStorage.getItem("autosallonCurrentUser")
    );

    const navLinks = document.querySelector(".nav-links");

    if (!currentUser || !navLinks) {
        return;
    }

   
    const loginLink = navLinks.querySelector('a[href="login.html"]');
    const registerLink = navLinks.querySelector('a[href="register.html"]');

    if (loginLink) {
        loginLink.parentElement.remove();
    }

    if (registerLink) {
        registerLink.parentElement.remove();
    }

    
    const accountItem = document.createElement("li");

    accountItem.className = "account-user";

    accountItem.textContent =
    currentUser.firstName + " " + currentUser.lastName;

    navLinks.appendChild(accountItem);
   
let profileMenu = document.querySelector(".profile-menu");

if (!profileMenu) {

    profileMenu = document.createElement("div");
    profileMenu.className = "profile-menu";

    profileMenu.innerHTML = `
        <button type="button" class="profile-btn"
            id="profileBtn" aria-label="Profili">
            👤
        </button>

        <div class="profile-dropdown" id="profileDropdown">

            <a href="settings.html">⚙️ Settings</a>

            <a href="searches.html">🔍 Kërkimet e mia</a>

            <a href="favorites.html">❤️ Vetura favorite</a>

            <a href="my-cars.html">🚗 Vetura të mia</a>

        </div>
    `;

    const profileBtn = profileMenu.querySelector("#profileBtn");
    const profileDropdown = profileMenu.querySelector("#profileDropdown");

    profileBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        profileDropdown.classList.toggle("show");
    });

    document.addEventListener("click", function (event) {
        if (!profileMenu.contains(event.target)) {
            profileDropdown.classList.remove("show");
        }
    });
}

const profileItem = document.createElement("li");

profileItem.className = "profile-nav-item";

profileItem.appendChild(profileMenu);

navLinks.appendChild(profileItem);


    
    const logoutItem = document.createElement("li");

    const logoutButton = document.createElement("button");

   logoutButton.textContent = "Logout";
   logoutButton.className = "btn btn-primary";

   logoutButton.style.backgroundColor = "#2563eb";
   logoutButton.style.color = "#ffffff";
   logoutButton.style.border = "none";
   logoutButton.style.borderRadius = "8px";
   logoutButton.style.padding = "10px 18px";
   logoutButton.style.fontSize = "14px";
   logoutButton.style.fontWeight = "600";
   logoutButton.style.cursor = "pointer";

    logoutItem.appendChild(logoutButton);
    navLinks.appendChild(logoutItem);

   
    logoutButton.addEventListener("click", function () {

        localStorage.removeItem("autosallonCurrentUser");

        window.location.href = "Home.html";

    });

});
