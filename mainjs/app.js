var usernamesignup = document.getElementById("signupname");
var emailsignup = document.getElementById("signupEmail");
var passwordsignup = document.getElementById("signupPassword");
var emaillogin = document.getElementById("signinEmail");
var passwordlogin = document.getElementById("signinPassword");
var signUpButton = document.getElementById("signup");
var loginButton = document.getElementById("login");
var logoutButton = document.getElementById("logout");
var messagesignup = document.getElementById("messagesignup");
var messagesignin = document.getElementById("messagesignin");
var usernameDisplay = document.getElementById("username");

var usersArray = JSON.parse(localStorage.getItem("users")) || [];

function validateName(name) {
  var nameRegex = /^[a-zA-Z\s]{3,}$/;
  return nameRegex.test(name);
}
function validateEmail(email) {
  var emailRegex = /^[a-zA-Z0-9_]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
}
function validatePassword(password) {
  var passwordRegex = /^[A-Za-z\d]{8,}$/;
  return passwordRegex.test(password);
}

// ====================== Sign Up ======================
if (signUpButton) {
  signUpButton.addEventListener("click", function () {
    if (
      usernamesignup.value.trim() === "" ||
      emailsignup.value.trim() === "" ||
      passwordsignup.value.trim() === ""
    ) {
      messagesignup.classList.remove("d-none");
      messagesignup.classList.add("text-danger");
      messagesignup.innerText = "Please enter all inputs";
      return;
    }
    if (validateName(usernamesignup.value.trim()) === false) {
      messagesignup.classList.remove("d-none");
      messagesignup.classList.add("text-danger");
      messagesignup.innerText = "Please enter a valid name";
      return;
    }
    if (validateEmail(emailsignup.value.trim()) === false) {
      messagesignup.classList.remove("d-none");
      messagesignup.classList.add("text-danger");
      messagesignup.innerText = "Please enter a valid email";
      return;
    }
    if (validatePassword(passwordsignup.value.trim()) === false) {
      messagesignup.classList.remove("d-none");
      messagesignup.classList.add("text-danger");
      messagesignup.innerText = "Password must be at least 8 characters long";
      return;
    }

    var emailExists = false;
    for (var i = 0; i < usersArray.length; i++) {
      if (usersArray[i].email === emailsignup.value.trim()) {
        emailExists = true;
        break;
      }
    }
    if (emailExists) {
      messagesignup.classList.remove("d-none");
      messagesignup.classList.add("text-danger");
      messagesignup.innerText =
        "This email already exists, please enter another email";
      return;
    }

    var users = {
      name: usernamesignup.value.trim(),
      email: emailsignup.value.trim(),
      password: passwordsignup.value.trim(),
    };
    usersArray.push(users);
    localStorage.setItem("users", JSON.stringify(usersArray));
    messagesignup.classList.remove("d-none");
    messagesignup.classList.remove("text-danger");
    messagesignup.classList.add("text-success");
    messagesignup.innerText = "Success";
  });
}

// ====================== sign In ======================
if (loginButton) {
  loginButton.addEventListener("click", function () {
    var email = emaillogin.value.trim();
    var password = passwordlogin.value.trim();
    if (email === "" || password === "") {
      messagesignin.classList.remove("d-none");
      messagesignin.classList.add("text-danger");
      messagesignin.innerText = "Please enter all inputs";
      return;
    }

    var foundUser = null;
    for (var i = 0; i < usersArray.length; i++) {
      if (usersArray[i].email === email) {
        var name = usersArray[i].name;
        foundUser = usersArray[i];
        break;
      }
    }

    if (foundUser === null) {
      messagesignin.classList.remove("d-none");
      messagesignin.classList.add("text-danger");
      messagesignin.innerText = "This email doesn't exist";
      return;
    }

    if (foundUser.password !== password) {
      messagesignin.classList.remove("d-none");
      messagesignin.classList.add("text-danger");
      messagesignin.innerText = "Wrong password";
      return;
    }
    localStorage.setItem("username", name);
    window.location.href = "home.html";
  });
}

// ====================== Display Username ======================
var displayName = localStorage.getItem("username");
if (usernameDisplay) {
  usernameDisplay.textContent = "Welcome " + displayName;
}

// ====================== Logout ======================
if (logoutButton) {
  logoutButton.addEventListener("click", function () {
    localStorage.removeItem("username");
    window.location.href = "login.html";
  });
}
