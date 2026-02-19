let isLogin = true;

const formTitle = document.getElementById("formTitle");
const nameField = document.getElementById("nameField");
const submitBtn = document.getElementById("submitBtn");
const toggleMessage = document.getElementById("toggleMessage");
const message = document.getElementById("message");

document.getElementById("authForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password || (!isLogin && !name)) {
        message.style.color = "red";
        message.textContent = "Please fill all required fields!";
        return;
    }

    message.style.color = "green";
    message.textContent = isLogin ? "Login Successful!" : "Registration Successful!";

    this.reset();
});

function toggleForm(event) {
    event.preventDefault();

    isLogin = !isLogin;

    if (isLogin) {
        formTitle.textContent = "Login";
        submitBtn.textContent = "Login";
        nameField.style.display = "none";
        toggleMessage.textContent = "Don't have an account?";
    } else {
        formTitle.textContent = "Register";
        submitBtn.textContent = "Register";
        nameField.style.display = "block";
        toggleMessage.textContent = "Already have an account?";
    }

    message.textContent = "";
}

function togglePassword() {
    const passwordInput = document.getElementById("password");
    passwordInput.type = passwordInput.type === "password" ? "text" : "password";
}
