# Validation: My Bookings

## Type check

- Run `npx tsc --noEmit`; it completes without errors.

## Manual checks

1. Start the app with `npx expo start` and open the My Bookings tab with no
   saved bookings. Confirm it shows `You have no bookings yet` and a large
   `Book a table` button. Press the button and confirm it opens the booking
   flow.
2. Save or load the SRK booking for Friday 25 December, 19:00, 4 guests, with
   1 plov and 2 salads. Confirm the list shows the confirmation number, date,
   time, guest count, and the saved pre-order total as `Pre-order: 115 000 UZS`.
3. Include a saved booking without a pre-order. Confirm its row shows
   `No pre-order`.
4. Include bookings both before and after the current date/time. Confirm all
   bookings are visible, upcoming bookings come first in soonest-to-latest
   order, and past bookings follow in latest-to-earliest order.

## Merge readiness

- The TypeScript check passes and all manual checks above succeed.
- The My Bookings list reads saved local data and handles both empty and
  populated states without adding dependencies or changing the Phase 9 scope.
