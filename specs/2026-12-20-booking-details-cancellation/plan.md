# Plan: Booking Details and Cancellation

1. **Open booking details**
   - Add a `See details` button to each booking in My Bookings, at least 56 px
     high with 18 pt text.
   - Open a Booking details screen for the selected saved booking.
   - Add the large `Back to My Bookings` button and register the route with
     Expo Router.

2. **Show the complete saved booking**
   - Display confirmation number, status, date, time, guest count, table
     number, guest name, and phone number.
   - Display each pre-order dish with quantity and subtotal, the total in UZS,
     and kitchen start time; show `No pre-order` when there are no dishes.
   - Match the existing wireframes and the high-contrast, readable styling in
     the tech stack.

3. **Cancel and persist a booking**
   - Add `Booking.cancel()` to the TypeScript model to match the UML class
     diagram and set the booking status to `cancelled`.
   - Show a large `Cancel booking` button for bookings that are not cancelled.
   - Ask `Cancel this booking?` with `Yes, cancel` and `No, keep it` before
     changing anything.
   - On confirmation, save the cancelled status in AsyncStorage, retain the
     booking in My Bookings, and make cancelled bookings stop blocking their
     table in availability checks.
   - Hide the Cancel button for cancelled bookings.

4. **Validate the feature**
   - Run `npx tsc --noEmit`.
   - Manually follow the Phase 9 scenarios in `validation.md`.
