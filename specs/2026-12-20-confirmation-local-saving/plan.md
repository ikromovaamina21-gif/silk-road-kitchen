# Phase 7 plan: Confirmation and local saving

1. **Create and persist the confirmed booking**
   - Define the local booking record from the approved fields: confirmation
     number, status, date, time, guests, table number, customer name and phone,
     pre-order items, total, kitchen start time, and creation time.
   - Read and write one booking list with the existing AsyncStorage dependency.
   - Generate a unique confirmation number in the `SRK-1042` style and save a
     booking with status `confirmed` and its optional pre-order in one record.

2. **Use saved bookings for availability**
   - Include locally saved confirmed bookings in the existing table availability
     checks.
   - Ensure the same table cannot be booked again at the same date and time;
     cancelled bookings do not block availability.

3. **Add confirmation and retry screens to the booking flow**
   - Show a booking summary followed by a “Confirm booking” button at least
     56 px high with text at least 18 pt.
   - After a successful save, show “Booking confirmed,” the confirmation number,
     booking and customer details, and pre-order details or “No pre-order.”
   - Include a “Back to Home” button.
   - If saving fails, preserve the entered details and show the specified error
     with a large “Try again” button.

4. **Record the local mock kitchen notification**
   - Call `Kitchen.notify(preOrder)` for a saved booking that has a pre-order.
   - Keep the mock notification local and limited to recording the call; do not
     send data to a restaurant or external kitchen.
   - Do not notify for a booking without a pre-order or for a failed save.

5. **Review feature validation**
   - Follow the confirmation, persistence, duplicate availability, pre-order,
     and save-retry checks in `validation.md`.
   - Run `npx tsc --noEmit` before the phase is considered complete.
