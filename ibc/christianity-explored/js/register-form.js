// The registration form has no destination yet (guidelines, open question 5),
// so submitting it does nothing. Browser validation still runs first.
const form = document.querySelector(".ce-form");

form?.addEventListener("submit", (event) => {
  event.preventDefault();
});
