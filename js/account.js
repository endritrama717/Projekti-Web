
document.addEventListener("DOMContentLoaded", function () {

    const currentUser = JSON.parse(
        localStorage.getItem("autosallonCurrentUser")
    );

    const navLinks = document.querySelector(".nav-links");

    if (!currentUser || !navLinks) {
        return;
    }

    // Fsheh Login dhe Register
    const loginLink = navLinks.querySelector('a[href="login.html"]');
    const registerLink = navLinks.querySelector('a[href="register.html"]');

    if (loginLink) {
        loginLink.parentElement.remove();
    }

    if (registerLink) {
        registerLink.parentElement.remove();
    }

    // Shfaq emrin e përdoruesit
    const accountItem = document.createElement("li");

    accountItem.className = "account-user";

    accountItem.textContent =
        "👤 " + currentUser.firstName + " " + currentUser.lastName;

    navLinks.appendChild(accountItem);

    // Krijo butonin Logout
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

    // Dalja nga llogaria
    logoutButton.addEventListener("click", function () {

        localStorage.removeItem("autosallonCurrentUser");

        window.location.href = "home.html";

    });

});
