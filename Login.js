


const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Fshih";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Shfaq";
    }

});




const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value;

    if (email === "" || password === "") {
        alert("Ju lutem plotësoni të gjitha fushat!");
        return;
    }

    window.location.href = "home.html";

});
