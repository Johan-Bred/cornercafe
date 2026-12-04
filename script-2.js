// Menyknappen: visar och döljer menyn i mobilen
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", function () {
  nav.classList.toggle("open");
});

// Anmälan: kontrollera fälten innan anmälan skickas
const form = document.querySelector("#booking-form");

if (form) {
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const countInput = document.querySelector("#date");
  const nameError = document.querySelector("#name-error");
  const emailError = document.querySelector("#email-error");
  const countError = document.querySelector("#date-error");
  const confirmation = document.querySelector("#confirmation");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let allOk = true;

    if (nameInput.value.trim() === "") {
      nameError.classList.remove("hidden");
      allOk = false;
    } else {
      nameError.classList.add("hidden");
    }

    if (emailInput.value.includes("@")) {
      emailError.classList.add("hidden");
    } else {
      emailError.classList.remove("hidden");
      allOk = false;
    }

    const count = Number(countInput.value);

    if (count >= 1 && count <= 5) {
      countError.classList.add("hidden");
    } else {
      countError.classList.remove("hidden");
      allOk = false;
    }

    if (allOk) {
      confirmation.textContent =
        "Tack " +
        nameInput.value.trim() +
        "! Du är anmäld. Vi mejlar mer information till " +
        emailInput.value +
        ".";
      confirmation.classList.remove("hidden");
    } else {
      confirmation.classList.add("hidden");
    }
  });
}
