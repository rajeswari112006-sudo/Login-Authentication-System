// Simple demo credentials
const USERNAME = "admin";
const PASSWORD = "12345";

const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent form from refreshing page

  const enteredUsername = document.getElementById("username").value;
  const enteredPassword = document.getElementById("password").value;

  if (enteredUsername === USERNAME && enteredPassword === PASSWORD) {
    message.style.color = "green";
    message.textContent = "Login Successful!";
    setTimeout(() => {
      window.location.href = "welcome.html"; // Redirect to next page
    }, 1000);
  } else {
    message.style.color = "red";
    message.textContent = "Invalid Username or Password!";
  }
});

