# Requirements: My Bookings

## Scope

Implement the Phase 8 My Bookings tab. Load locally saved bookings from
AsyncStorage and show the guest a readable list. This phase does not add booking
details navigation or cancellation; those belong to Phase 9.

## Guest experience

- Show all locally saved bookings, with upcoming bookings first.
- Each booking shows its confirmation number, date, time, and number of guests
  in large, readable text.
- For a booking with a pre-order, show its total in UZS in the form
  `Pre-order: 115 000 UZS` (the amount reflects that booking's saved total).
- For a booking without a pre-order, show `No pre-order`.
- When there are no saved bookings, show `You have no bookings yet` and a large
  `Book a table` button that opens the booking flow.
- Follow the My Bookings screen in `docs/wireframes/wireframes.jpg`, and retain
  the high contrast, readable text, and button sizing from the tech stack.

## Context and decisions

- Booking data and optional pre-orders are saved on this device with
  AsyncStorage. The screen reads the existing saved booking model and does not
  require a server or new library.
- The example populated state is the SRK booking for Friday 25 December at
  19:00, 4 guests, with 1 plov and 2 salads. Its pre-order line shows its saved
  total. A booking without a pre-order shows `No pre-order`.
- Upcoming bookings appear first. Within upcoming bookings, order by date and
  time from soonest to latest; show past bookings after them, most recent first.
- The wireframe includes a “See details” action. Phase 8 remains a list only;
  details navigation is deferred to Phase 9.
- Keep implementation readable for a first-year student and use only the
  documented TypeScript, Expo / React Native, Expo Router, AsyncStorage, and
  React Native StyleSheet stack.

## Out of scope

- Booking detail screens, cancellation, or changing booking status.
- Editing bookings or pre-orders.
- Sending booking or pre-order information to the restaurant.
