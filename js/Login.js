
document.addEventListener("DOMContentLoaded", function () {

    const passwordInput = document.getElementById("password");
    const togglePassword = document.getElementById("togglePassword");
    const loginForm = document.getElementById("loginForm");


    togglePassword.addEventListener("click", function () {

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            togglePassword.textContent = "Fshih";
        } else {
            passwordInput.type = "password";
            togglePassword.textContent = "Shfaq";
        }

    });


    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = passwordInput.value;

        const users = JSON.parse(
            localStorage.getItem("autosallonUsers")
        ) || [];

        const user = users.find(u =>
            u.email === email && u.password === password
        );

        if (!user) {
            alert("Emaili ose fjalëkalimi është gabim!");
            return;
        }

        localStorage.setItem("autosallonCurrentUser", JSON.stringify({
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email
        }));

        window.location.href = "Home.html";

    });

});
