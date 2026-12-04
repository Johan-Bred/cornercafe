// Menyknappen: visar och döljer menyn i mobilen
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", function () {
  nav.classList.toggle("open");
});

// Anmälan: kontrollera fälten innan anmälan skickas
const form = document.querySelector("#booking-form");
const nameInput = document.querySelector("#name");
const nameError = document.querySelector("#name-error");
const emailInput = document.querySelector("#email");
const emailError = document.querySelector("#email-error");
const dateInput = document.querySelector("#date");
const dateError = document.querySelector("#date-error");
const countInput = document.querySelector("#count");
const countError = document.querySelector("#count-error");
const confirmation = document.querySelector("#confirmation");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let allOk = true;

  if (nameInput.value.trim() === "") {
    nameError.classList.remove("hidden");
  } else {
    nameError.classList.add("hidden");
  }
  if (emailInput.value.includes("@")) {
    emailError.classList.add("hidden");
  } else {
    emailError.classList.remove("hidden");
  }
  if (dateInput.value) {
    dateError.classList.add("hidden");
  } else {
    dateError.classList.remove("hidden");
  }
  const count = Number(countInput.value);

  if (count >= 1 && count <= 8) {
    countError.classList.add("hidden");
  } else {
    countError.classList.remove("hidden");
  }

  if (allOk) {
    confirmation.textContent =
      "Tack " +
      nameInput.value.trim() +
      "! Vi har tagit emot din bokning den " +
      dateInput.value +
      " för " +
      countInput.value +
      " personer. Vi mejlar mer information till " +
      emailInput.value +
      ".";
    confirmation.classList.remove("hidden");
  } else {
    confirmation.classList.add("hidden");
  }
});
