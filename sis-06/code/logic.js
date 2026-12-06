
import { validateInputs } from "./validation.js";

export function checkSeatRequest(input) {
  const validation = validateInputs(input);

  // 1. Reject invalid input first
  if (!validation.valid) {
    return {
      status: validation.status,
      message: validation.message,
    };
  }

  const { requestedSeats, availableSeats, requestsOpen } = validation;

  // 2. Check whether requests are open
  if (!requestsOpen) {
    return {
      status: "REJECTED",
      message: "Requests are closed.",
    };
  }

  // 3. Check available capacity
  if (requestedSeats > availableSeats) {
    return {
      status: "REJECTED",
      message: "Not enough seats.",
    };
  }

  // 4. Accept the request
  return {
    status: "ACCEPTED",
    message: "Seat request accepted.",
  };
}
