document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (!storedUser) {
    document.getElementById("msg").innerHTML = `<div class="alert alert-danger">No registered user found.</div>`;
    return;
  }

  if (storedUser.email === email && storedUser.password === password) {
    localStorage.setItem("loggedIn", "true");
    document.getElementById("msg").innerHTML = `<div class="alert alert-success">Login successful! Redirecting...</div>`;
    setTimeout(() => {
      window.location.href = "profile.html";
    }, 1000);
  } else {
    document.getElementById("msg").innerHTML = `<div class="alert alert-danger">Invalid email or password.</div>`;
  }
});
