
document.addEventListener("DOMContentLoaded", function () {

    const forgotPassword = document.getElementById("forgotPassword");

    const modal = document.createElement("div");

    modal.className = "forgot-modal";

    modal.innerHTML = `
        <div class="forgot-box">

            <button type="button" class="forgot-close" id="closeForgot">
                &times;
            </button>

            <span class="forgot-label">LLOGARIA JOTE</span>

            <h2>Harrove fjalëkalimin?</h2>

            <p>Plotëso të dhënat për të ndryshuar fjalëkalimin.</p>

            <form id="resetPasswordForm">

                <label>Email Adresa</label>

                <input type="email"
                    id="resetEmail"
                    placeholder="Shkruaj email adresën"
                    required>

                <label>Fjalëkalimi i ri</label>

                <input type="password"
                    id="newPassword"
                    placeholder="Shkruaj fjalëkalimin e ri"
                    minlength="8"
                    required>

                <label>Konfirmo fjalëkalimin</label>

                <input type="password"
                    id="confirmNewPassword"
                    placeholder="Përsërite fjalëkalimin"
                    minlength="8"
                    required>

                <label class="forgot-show">
                    <input type="checkbox" id="showNewPassword">
                    Shfaq fjalëkalimin
                </label>

                <p id="forgotMessage" role="status"></p>

                <button type="submit" class="forgot-submit">
                    Ndrysho fjalëkalimin →
                </button>

            </form>

            <button type="button" id="backToLogin" class="back-login">
                ← Kthehu te Login
            </button>

        </div>
    `;

    document.body.appendChild(modal);

const style = document.createElement("style");

style.textContent = `
    .forgot-modal {
        position: fixed !important;
        inset: 0 !important;
        background: rgba(0,0,0,0.65);
        backdrop-filter: blur(5px);
        display: none !important;
        align-items: center;
        justify-content: center;
        z-index: 999999;
        padding: 20px;
    }

    .forgot-modal.show {
        display: flex !important;
    }

    .forgot-box {
        position: relative;
        background: #ffffff;
        color: #10141c;
        width: 100%;
        max-width: 450px;
        max-height: 90vh;
        overflow-y: auto;
        padding: 30px;
        border-radius: 18px;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        font-family: Arial, sans-serif;
    }

    .forgot-label {
        color: #2563eb;
        font-size: 13px;
        font-weight: bold;
    }

    .forgot-box h2 {
        color: #10141c;
        font-size: 26px;
        margin: 12px 0;
    }

    .forgot-box p {
        color: #64748b;
        font-size: 14px;
        margin-bottom: 15px;
    }

    .forgot-box form {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .forgot-box label {
        color: #10141c;
        font-size: 14px;
        font-weight: bold;
    }

    .forgot-box input:not([type="checkbox"]) {
        width: 100%;
        padding: 14px;
        border: 1px solid #d1d5db;
        border-radius: 8px;
        background: #f8fafc;
        color: #10141c;
        font-size: 14px;
        outline: none;
    }

    .forgot-box input:focus {
        border-color: #2563eb;
    }

    .forgot-show {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .forgot-submit {
        background: #2563eb !important;
        color: white !important;
        padding: 14px;
        border: none;
        border-radius: 8px;
        font-size: 15px;
        font-weight: bold;
        cursor: pointer;
    }

    .forgot-submit:hover {
        background: #1d4ed8 !important;
    }

    .forgot-close {
        position: absolute;
        top: 10px;
        right: 15px;
        background: transparent;
        border: none;
        color: #64748b;
        font-size: 28px;
        cursor: pointer;
    }

    .back-login {
        display: block;
        margin: 20px auto 0;
        background: transparent;
        border: none;
        color: #2563eb;
        font-size: 14px;
        font-weight: bold;
        cursor: pointer;
    }

    #forgotMessage {
        font-size: 13px;
        margin: 0;
    }
`;

document.head.appendChild(style);


   
    forgotPassword.addEventListener("click", function (event) {

        event.preventDefault();

        modal.classList.add("show");

        document.getElementById("resetEmail").focus();

    });

    
    function closeModal() {

        modal.classList.remove("show");

        document.getElementById("resetPasswordForm").reset();

        document.getElementById("forgotMessage").textContent = "";

        document.getElementById("newPassword").type = "password";

        document.getElementById("confirmNewPassword").type = "password";

    }

    document.getElementById("closeForgot")
        .addEventListener("click", closeModal);

    document.getElementById("backToLogin")
        .addEventListener("click", closeModal);

    modal.addEventListener("click", function (event) {

        if (event.target === modal) {
            closeModal();
        }

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeModal();
        }

    });

    
    document.getElementById("showNewPassword")
        .addEventListener("change", function () {

            const type = this.checked ? "text" : "password";

            document.getElementById("newPassword").type = type;

            document.getElementById("confirmNewPassword").type = type;

        });

    
    document.getElementById("resetPasswordForm")
        .addEventListener("submit", function (event) {

            event.preventDefault();

            const email = document.getElementById("resetEmail")
                .value.trim().toLowerCase();

            const password = document.getElementById("newPassword").value;

            const confirmPassword = document.getElementById(
                "confirmNewPassword"
            ).value;

            const message = document.getElementById("forgotMessage");

            message.style.color = "#dc2626";

            if (password.length < 8) {

                message.textContent =
                    "Fjalëkalimi duhet të ketë së paku 8 karaktere!";

                return;

            }

            if (password !== confirmPassword) {

                message.textContent =
                    "Fjalëkalimet nuk përputhen!";

                return;

            }

            try {

                const users = JSON.parse(
                    localStorage.getItem("autosallonUsers")
                ) || [];

                const user = users.find(
                    user => user.email === email
                );

                if (!user) {

                    message.textContent =
                        "Ky email nuk është i regjistruar!";

                    return;

                }

                user.password = password;

                localStorage.setItem(
                    "autosallonUsers",
                    JSON.stringify(users)
                );

                message.style.color = "#16a34a";

                message.textContent =
                    "Fjalëkalimi u ndryshua me sukses!";

                document.getElementById("email").value = email;

                document.getElementById("password").value = "";

                setTimeout(function () {

                    closeModal();

                }, 2000);

            } catch (error) {

                message.textContent =
                    "Ndodhi një gabim. Provo përsëri.";

            }

        });

});
