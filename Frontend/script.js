<<<<<<< HEAD
const API = "http://localhost:5000";

// Register
function register() {
  fetch(API + "/register", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    })
  }).then(res => res.text()).then(alert);
}

// Login
function login() {
  fetch(API + "/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      email: document.getElementById("l_email").value,
      password: document.getElementById("l_password").value
    })
  }).then(res => res.text()).then(alert);
}

// Add Complaint
function addComplaint() {
  fetch(API + "/complaint", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      name: document.getElementById("c_name").value,
      issue: document.getElementById("issue").value
    })
  }).then(res => res.text()).then(alert);
}

// Get Schemes
function getSchemes() {
  fetch(API + "/schemes")
  .then(res => res.json())
  .then(data => {
    const list = document.getElementById("schemesList");
    list.innerHTML = "";
    data.forEach(s => {
      const li = document.createElement("li");
      li.textContent = s.title + " - " + s.description;
      list.appendChild(li);
    });
  });
=======
const API = "http://localhost:5000";

// Register
function register() {
  fetch(API + "/register", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    })
  }).then(res => res.text()).then(alert);
}

// Login
function login() {
  fetch(API + "/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      email: document.getElementById("l_email").value,
      password: document.getElementById("l_password").value
    })
  }).then(res => res.text()).then(alert);
}

// Add Complaint
function addComplaint() {
  fetch(API + "/complaint", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      name: document.getElementById("c_name").value,
      issue: document.getElementById("issue").value
    })
  }).then(res => res.text()).then(alert);
}

// Get Schemes
function getSchemes() {
  fetch(API + "/schemes")
  .then(res => res.json())
  .then(data => {
    const list = document.getElementById("schemesList");
    list.innerHTML = "";
    data.forEach(s => {
      const li = document.createElement("li");
      li.textContent = s.title + " - " + s.description;
      list.appendChild(li);
    });
  });
>>>>>>> 5b6f86ee4616ee7fa72d97be5b051696f0818db5
}