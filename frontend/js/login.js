// Cambio de rol dinámico
const roleButtons = document.querySelectorAll(".role-btn");
let currentRole = "admin";

roleButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    roleButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentRole = btn.dataset.role;
  });
});

// Simulación de login
document.getElementById("loginForm").addEventListener("submit", e => {
  e.preventDefault();
  switch (currentRole) {
    case "admin":
      window.location.href = "admin-dashboard.html";
      break;
    case "supervisor":
      window.location.href = "supervisor-dashboard.html";
      break;
    case "operario":
      window.location.href = "operario-dashboard.html";
      break;
  }
});

// Modo alto contraste
const contrastToggle = document.getElementById("contrast-toggle");
contrastToggle.addEventListener("change", e => {
  document.body.classList.toggle("high-contrast", e.target.checked);
});
