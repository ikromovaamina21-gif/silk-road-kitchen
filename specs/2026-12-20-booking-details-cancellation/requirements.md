# Requirements: Booking Details and Cancellation

## Scope

Implement Phase 9 of `specs/roadmap.md`: open a saved booking's details from
My Bookings, and let the guest cancel it. Keep booking data on the device with
the existing AsyncStorage service. Do not add dependencies, server calls, or
staff screens.

## Guest experience

- Every booking in My Bookings has a `See details` button at least 56 px high
  with text at least 18 pt. It opens the details for that booking.
- The Booking details screen shows the confirmation number, status, date,
  time, number of guests, table number, guest name, and phone number.
- When a pre-order exists, show each dish name, quantity, and subtotal, plus
  the total in UZS and kitchen start time. When there is no pre-order, show
  `No pre-order`.
- Show a `Cancel booking` button at least 56 px high with text at least 18 pt
  for a booking whose status is not `cancelled`.
- Before cancellation, ask `Cancel this booking?` and offer `Yes, cancel` and
  `No, keep it`.
- `No, keep it` closes the prompt without changing the booking or storage.
- `Yes, cancel` sets the status to `cancelled` through `Booking.cancel()` and
  persists that status in AsyncStorage.
- Keep cancelled bookings in My Bookings and mark their status `Cancelled`.
  Do not show a Cancel button on a cancelled booking.
- A cancelled booking does not block its table when checking availability.
- Show a `Back to My Bookings` button at least 56 px high with text at least
  18 pt that returns to the list.

## Design and implementation constraints

- Follow `docs/wireframes/wireframes.jpg`, `docs/wireframes/user-flow.jpg`,
  and the booking and table relationships in `docs/uml/class-diagram.jpg`.
- The UML class diagram defines `Booking.cancel()` and `Table.isFree(date,
  time)`. Add the missing `Booking.cancel()` behavior to the TypeScript model
  as part of this phase; availability must ignore bookings with cancelled
  status.
- Reuse Expo Router, React Native StyleSheet, the existing booking model,
  AsyncStorage storage, and bundled menu/table data. Keep the code simple and
  readable.
- All booking details and cancellation state remain local to this device.

## Out of scope

- Editing a booking or its pre-order.
- Sending cancellation or booking details to the restaurant.
- Login, payment, notifications, or new libraries.
