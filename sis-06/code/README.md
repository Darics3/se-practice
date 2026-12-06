
# Event Seat Request Checker

## Description

A small educational application that checks whether a fictional event seat request can be accepted.

The application does not reserve seats or change event capacity.

## Technology

- HTML5
- CSS3
- JavaScript (ES modules)
- Python HTTP server for local development
- No third-party dependencies

## Project Structure

- `index.html` — user interface
- `style.css` — styling
- `app.js` — connects the form to the application logic
- `validation.js` — validates user inputs
- `logic.js` — evaluates seat requests
- `output.js` — displays the decision

## How to Run

Open a terminal inside the `code` directory.

Start a local HTTP server:

```bash
python -m http.server 8000
```

Open the application in your browser:

```text
http://localhost:8000
```

Stop the server with Ctrl+C.

## Input Contract

- `requestedSeats`: integer from 1 to 4
- `availableSeats`: integer from 0 to 100
- `requestsOpen`: true or false

## Possible Results

- `ACCEPTED` — Seat request accepted.
- `REJECTED` — Not enough seats.
- `REJECTED` — Requests are closed.
- `INVALID` — Invalid input with an explanatory message.

## Testing

Use the T1-T10 test cases documented in `sis-06/report.md`, section 5.

All tests must be executed against both the code-based and low-code versions.

## Limitations

This application uses fictional data only. It does not authenticate users, store bookings or process payments.
