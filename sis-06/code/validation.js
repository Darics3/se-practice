
function parseInteger(value) {
  if (typeof value === "number") {
    return Number.isSafeInteger(value) ? value : null;
  }

  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();

  if (!/^(0|[1-9]\d*)$/.test(trimmed)) {
    return null;
  }

  const number = Number(trimmed);

  return Number.isSafeInteger(number) ? number : null;
}

export function validateInputs(input) {

  // Reject missing or malformed input objects safely.
  if (input === null || typeof input !== "object" || Array.isArray(input)) {
    return {
      valid: false,
      status: "INVALID",
      message: "Choose 1 to 4 seats.",
    };
  }
  const requestedSeats = parseInteger(input.requestedSeats);

  if (requestedSeats === null || requestedSeats < 1 || requestedSeats > 4) {
    return {
      valid: false,
      status: "INVALID",
      message: "Choose 1 to 4 seats.",
    };
  }

  const availableSeats = parseInteger(input.availableSeats);

  if (availableSeats === null || availableSeats < 0 || availableSeats > 100) {
    return {
      valid: false,
      status: "INVALID",
      message: "Enter a valid available seat count (0-100).",
    };
  }

  let requestsOpen;

  if (input.requestsOpen === true || input.requestsOpen === "true") {
    requestsOpen = true;
  } else if (input.requestsOpen === false || input.requestsOpen === "false") {
    requestsOpen = false;
  } else {
    return {
      valid: false,
      status: "INVALID",
      message: "Select whether requests are open.",
    };
  }

  return {
    valid: true,
    requestedSeats,
    availableSeats,
    requestsOpen,
  };
}
