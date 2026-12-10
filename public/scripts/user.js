import { fetchData, setCurrentUser } from "./main.js";

// Register form handling 
let registerForm = document.getElementById("register-form");

if (registerForm) {
    registerForm.addEventListener("submit", register);
}
function register(e) {
     e.preventDefault();
    
    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("passwd").value;

    const user = {
        username: username,
        email: email,
        password: password
    };
    
    fetchData("/user/register", user, "POST")
        .then (data => {
            setCurrentUser(data);
            window.location.href = "game.html";
        })
        .catch (error => {
            const errorSection = document.querySelector("#register-form .error");
            errorSection.innerText = error.message;
        })
}

// Login form handling
let loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", login);
}

function login(e) {
    e.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("passwd").value;

    const user = {
        username: username,
        password: password
    };
    
    fetchData("/user/login", user, "POST")
        .then(data => {
            setCurrentUser(data);
            window.location.href = "game.html";
        })
        .catch(error => {
            const errorSection = document.querySelector("#login-form .error");
            errorSection.textContent = error.message;
        });
}