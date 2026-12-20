# Phase 7 requirements: Confirmation and local saving

## Scope

After the guest reviews the booking and optional pre-order summary, let them
confirm the booking. Create a confirmed booking with its selected table and
optional pre-order, save it in one local booking list with AsyncStorage, and
show a confirmation screen. Locally saved confirmed bookings must be included
when checking table availability.

## Context

- Roadmap Phase 7 requires a confirmed `Booking`, a confirmation number,
  AsyncStorage persistence, and clear communication that the confirmation is
  stored on the device.
- The mission and tech stack define local-only bookings and list
  `@react-native-async-storage/async-storage` as the persistence dependency.
- The wireframe user flow proceeds from pre-order to booking confirmation. The
  UML class diagram links a `Booking` to an optional `PreOrder`; the sequence
  diagram includes a kitchen notification after booking confirmation.
- Existing phases provide the booking form, table selection, optional
  pre-order draft, and bundled table and menu data.
- The user's Phase 7 decision requests a mock `Kitchen.notify(preOrder)` that
  only records the notification. This is local mock behavior, not external
  kitchen delivery, so pre-orders remain on the device and are not sent to the
  restaurant.
- Use the existing Expo, React Native, Expo Router, TypeScript, AsyncStorage,
  and `StyleSheet` stack. Do not add a dependency.

## Decisions

- Show the booking summary and a “Confirm booking” button before saving. The
  button is at least 56 px high and its text is at least 18 pt.
- On confirmation, create a `Booking` with status `confirmed`, its selected
  table, customer details, date, time, guest count, and optional pre-order.
- Generate a unique confirmation number in the `SRK-1042` style.
- Store one list of booking records in AsyncStorage. Each record contains:
  confirmation number, status, date, time, guests, table number, customer name,
  customer phone, pre-order items (menu item id, name, quantity, and price),
  total, kitchen start time, and creation time. For no pre-order, store an empty
  item list, a total of 0 UZS, and a null kitchen start time.
- Save each confirmed booking and its optional pre-order details together in
  one record. Keep the saved data on the current device.
- After saving, show a “Booking confirmed” screen with the confirmation number
  in large text; date, time, guests, table, name, and phone; and either the
  selected pre-order items, total in UZS and kitchen start time, or “No
  pre-order.” Include a “Back to Home” button.
- For a booking with a pre-order, call a local mock `Kitchen.notify(preOrder)`
  that records the notification. It must not contact an external service or
  restaurant. Do not call it when there is no pre-order or when saving fails.
- If saving fails, remain in the flow, keep entered details, and show exactly:
  “Could not save your booking. Please try again.” Provide a “Try again” button
  at least 56 px high with text at least 18 pt.
- Include saved confirmed bookings in availability checks so an already saved
  table and date/time cannot be booked again. Cancelled bookings do not block
  availability.

## Out of scope

- External kitchen or restaurant messaging, backend services, or shared booking
  data.
- Login, payments, push notifications, booking list/detail screens, and
  cancellation UI (later roadmap phases).
- New dependencies or changes to restaurant hours and menu data.
