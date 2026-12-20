# Phase 7 validation: Confirmation and local saving

## Manual acceptance checks

1. Start from the booking flow and choose Friday 25 Dec at 19:00 for 4 guests.
   Enter a name and phone number, choose the available table, and select 1 plov
   and 2 Achichuk salads.
2. Review the summary. Confirm that the “Confirm booking” button is at least
   56 px high and uses text at least 18 pt.
3. Tap “Confirm booking.” Confirm that the booking is saved with status
   `confirmed`, has a unique `SRK-` confirmation number, and includes its table,
   guest details, pre-order quantities, total of 115 000 UZS, and kitchen start
   time.
4. Confirm the “Booking confirmed” screen shows the confirmation number in
   large text, date, time, guests, table, name, phone, pre-order items, total,
   and kitchen start time. Confirm that “Back to Home” returns to Home.
5. Reload the app and verify that the booking remains in the AsyncStorage
   booking list.
6. Check the same date and time for a party that would use the saved table.
   Verify that this table is unavailable. Verify that a cancelled saved booking
   does not block its table.
7. Complete a booking without a pre-order. Verify that the confirmation says
   “No pre-order” and the mock kitchen is not notified.
8. Verify that a confirmed booking with a pre-order calls the local mock
   `Kitchen.notify(preOrder)` once and that this mock records the call without
   sending data outside the app.
9. Exercise a save failure. Verify the exact message “Could not save your
   booking. Please try again.”, a large “Try again” button, and that retry
   retains the entered booking and pre-order details. Verify failed saves do
   not trigger the mock kitchen notification.

## Merge checks

- `npx tsc --noEmit` passes.
- The manual acceptance checks above pass, including persistence after reload,
  duplicate table/time blocking, and the save retry path.
- No dependency beyond `specs/tech-stack.md` is added.
