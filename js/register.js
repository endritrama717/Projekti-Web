document.addEventListener("DOMContentLoaded", function () {

    const registerForm = document.getElementById("registerForm");
    const message = document.getElementById("registerMessage");

    // Shfaq dhe fsheh fjalëkalimin
    document.querySelectorAll(".show-password").forEach(button => {

        button.addEventListener("click", function () {

            const input = document.getElementById(
                this.dataset.target
            );

            if (input.type === "password") {
                input.type = "text";
                this.textContent = "Fshih";
            } else {
                input.type = "password";
                this.textContent = "Shfaq";
            }

        });

    });

    function showMessage(text, type) {
        message.textContent = text;
        message.className = "register-message " + type;
    }

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const firstName = document.getElementById("firstName").value.trim();
        const lastName = document.getElementById("lastName").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const terms = document.getElementById("terms").checked;

        if (firstName.length < 2 || lastName.length < 2) {
            showMessage("Emri dhe mbiemri duhet të kenë së paku 2 karaktere.", "error");
            return;
        }

        if (password.length < 8) {
            showMessage("Fjalëkalimi duhet të ketë së paku 8 karaktere.", "error");
            return;
        }

        if (password !== confirmPassword) {
            showMessage("Fjalëkalimet nuk përputhen!", "error");
            return;
        }

        if (!terms) {
            showMessage("Duhet të pranoni kushtet e përdorimit.", "error");
            return;
        }

        let users = [];

        try {
            users = JSON.parse(
                localStorage.getItem("autosallonUsers")
            ) || [];

            if (!Array.isArray(users)) {
                throw new Error("Invalid data");
            }

        } catch (error) {
            showMessage("Ndodhi një gabim gjatë leximit të të dhënave.", "error");
            return;
        }

        const existingUser = users.find(user =>
            user.email === email
        );

        if (existingUser) {
            showMessage("Ky email është regjistruar më herët!", "error");
            return;
        }

        users.push({
            firstName,
            lastName,
            email,
            password
        });

        try {

            localStorage.setItem(
                "autosallonUsers",
                JSON.stringify(users)
            );

        } catch (error) {

            showMessage("Regjistrimi dështoi. Provo përsëri.", "error");
            return;

        }

        
localStorage.setItem("autosallonCurrentUser", JSON.stringify({
    firstName,
    lastName,
    email
}));

showMessage(
    "Regjistrimi u krye me sukses! Po kaloni në Home...",
    "success"
);

registerForm.reset();

setTimeout(function () {
    window.location.href = "Home.html";
}, 1800);


    });

});