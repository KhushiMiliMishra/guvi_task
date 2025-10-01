// Redirect to login if not logged in
if (localStorage.getItem("loggedIn") !== "true") {
  window.location.href = "login.html";
}

const storedUser = JSON.parse(localStorage.getItem("user"));
if (storedUser) {
  document.getElementById("name").value = storedUser.name || "";
  document.getElementById("age").value = storedUser.age || "";
  document.getElementById("dob").value = storedUser.dob || "";
  document.getElementById("contact").value = storedUser.contact || "";
}

document.getElementById("profileForm").addEventListener("submit", function(e) {
  e.preventDefault();

  storedUser.name = document.getElementById("name").value.trim();
  storedUser.age = document.getElementById("age").value.trim();
  storedUser.dob = document.getElementById("dob").value;
  storedUser.contact = document.getElementById("contact").value.trim();

  localStorage.setItem("user", JSON.stringify(storedUser));
  document.getElementById("msg").innerHTML = `<div class="alert alert-success">Profile updated!</div>`;
});

document.getElementById("logoutBtn").addEventListener("click", function() {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
});
