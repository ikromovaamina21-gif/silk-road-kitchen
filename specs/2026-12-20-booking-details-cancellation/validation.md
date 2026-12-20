# Validation: Booking Details and Cancellation

## Type check

- Run `npx tsc --noEmit`; it completes without errors.

## Manual checks

1. Start the app with `npx expo start`, open My Bookings, and open booking
   `SRK-9341` with its `See details` button. Confirm the details screen shows
   confirmation number, status, Friday 25 December 2026 at 19:00, 4 guests,
   table, guest name, phone, each pre-order dish with quantity and subtotal,
   total in UZS, and kitchen start time.
2. On SRK-9341, press `Cancel booking`. Confirm the prompt says `Cancel this
   booking?` and has `Yes, cancel` and `No, keep it` actions.
3. Choose `No, keep it`. Confirm the prompt closes and the booking remains
   unchanged and active.
4. Open the prompt again and choose `Yes, cancel`. Confirm the booking status
   changes to cancelled and is saved in AsyncStorage. Return to My Bookings,
   reload/reopen the page, and confirm the booking remains listed as
   `Cancelled` with no Cancel button on its details screen.
5. Try booking the same table for Friday 25 December 2026 at 19:00. Confirm
   the cancelled SRK-9341 booking no longer blocks that table.
6. Confirm the `See details`, `Cancel booking`, and `Back to My Bookings`
   buttons meet the minimum size and text size requirements.
7. Open the app in a web browser, go to My Bookings, and open an active
   booking's details. Tap `Cancel booking` and confirm the on-screen prompt
   says `Cancel this booking?` and shows `Yes, cancel` and `No, keep it`.
   Choose `No, keep it` and confirm the booking stays active. Open the prompt
   again, choose `Yes, cancel`, and confirm the booking is marked Cancelled.

## Completion criteria

- The type check and all manual checks pass.
- Booking details and cancellation use the saved local booking, match the
  design, and add no dependencies.
