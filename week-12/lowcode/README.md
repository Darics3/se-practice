
# Week 12 - Low-Code Build

Builder: Google Sheets
Plan: Free

The Smart Campus Room A-101 availability checker was built in Google Sheets using formulas and two worksheets: Form and Bookings.

The Form worksheet contains start, durationMinutes, now, roomBlocked, reasonCode, isAvailable, and message.

The Bookings worksheet contains two fixed fictional reservations:
- B1: 10:00-11:00
- B2: 14:00-15:00

The Google Sheets implementation was manually tested against T1-T8. All eight cases produced the expected results, including unchanged bookings in T8.

Export: smart-campus-lowcode.xlsx
Screenshot: ../evidence/lowcode-form.png

The original application runs in Google Sheets. The Excel file is an export; its formula compatibility has not yet been independently verified.
