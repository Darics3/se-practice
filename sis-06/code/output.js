
export function showResult(result) {
  const statusElement = document.getElementById("result-status");
  const messageElement = document.getElementById("result-message");

  if (!statusElement || !messageElement) {
    return;
  }

  statusElement.textContent = result.status;
  messageElement.textContent = result.message;

  statusElement.className = "result-status";

  if (result.status === "ACCEPTED") {
    statusElement.classList.add("accepted");
  } else if (result.status === "REJECTED") {
    statusElement.classList.add("rejected");
  } else {
    statusElement.classList.add("invalid");
  }
}
