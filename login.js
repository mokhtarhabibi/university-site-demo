/* Premium login validation and demo authentication. */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("[data-login-form]");
  if (!form) return;

  form.querySelectorAll("input").forEach((input) => {
    input.placeholder = " ";
    input.addEventListener("input", () => {
      input.parentElement.classList.toggle("filled", Boolean(input.value));
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;
    const { email, password } = form;

    form.querySelectorAll("small").forEach((small) => {
      small.textContent = "";
    });

    if (!email.validity.valid) {
      email.parentElement.querySelector("small").textContent = PortalLang.current === "ar" ? "أدخل بريدا إلكترونيا صحيحا" : "Enter a valid email";
      valid = false;
    }

    if (password.value.length < 6) {
      password.parentElement.querySelector("small").textContent = PortalLang.current === "ar" ? "كلمة المرور قصيرة" : "Password is too short";
      valid = false;
    }

    if (!valid) return;

    if (email.value === "student@univ-eltarf.dz" && password.value === "student2026") {
      localStorage.setItem("portalLoggedIn", "true");
      localStorage.setItem("portalStudent", "Mokhtar");
      location.href = "dashboard.html";
      return;
    }

    const region = document.querySelector(".toast-region");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = PortalLang.current === "ar" ? "بيانات الدخول التجريبية غير صحيحة" : "Use the demo credentials shown below";
    region.appendChild(toast);
    setTimeout(() => toast.remove(), 2600);
  });
});
