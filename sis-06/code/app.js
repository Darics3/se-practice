
import { checkSeatRequest } from "./logic.js";
import { showResult } from "./output.js";

const form = document.getElementById("seat-form");
const requestedInput = document.getElementById("requested-seats");
const availableInput = document.getElementById("available-seats");
const requestsOpenInput = document.getElementById("requests-open");

// Check that all required HTML elements exist before using them.
if (!form || !requestedInput || !availableInput || !requestsOpenInput) {
  console.error(
    "Event Seat Request Checker: required form elements are missing."
  );
} else {
  form.addEventListener("submit", (event) => {
    // Prevent the page from reloading
    event.preventDefault();

    // 1. Collect the user's input
    const input = {
      requestedSeats: requestedInput.value,
      availableSeats: availableInput.value,
      requestsOpen: requestsOpenInput.value,
    };

    // 2. Check the request using business logic
    const result = checkSeatRequest(input);

    // 3. Display the decision
    showResult(result);
  });
}
