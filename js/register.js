document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!name || !email || !password) {
    document.getElementById("msg").innerHTML = `<div class="alert alert-danger">All fields are required.</div>`;
    return;
  }

  // Save user in localStorage
  const user = { name, email, password, age: "", dob: "", contact: "" };
  localStorage.setItem("user", JSON.stringify(user));

  document.getElementById("msg").innerHTML = `<div class="alert alert-success">Registration successful! Redirecting...</div>`;

  setTimeout(() => {
    window.location.href = "login.html";
  }, 1500);
});
