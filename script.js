// login.js

document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const nid = document.getElementById("nid").value.trim();
    const password = document.getElementById("password").value.trim();

    // Dummy login credentials 
    const validNID = "123456789";
    const validPassword = "password";

    if (nid === validNID && password === validPassword) {
        // Hide login, show main content
        document.getElementById("login-page").style.display = "none";
        document.getElementById("main-content").style.display = "block";
    } else {
        // Show error
        document.getElementById("login-error").style.display = "block";
    }
});
