
// SHOW / HIDE PASSWORD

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


// LOGIN FORM

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value;

    if (email === "" || password === "") {
        alert("Ju lutem plotësoni të gjitha fushat!");
        return;
    }

    alert("Formulari u plotësua me sukses!");

});
