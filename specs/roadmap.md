# Roadmap

Each phase is a small, reviewable slice that follows the guest flow in
`docs/wireframes/user-flow.jpg`, the screens in `docs/wireframes/wireframes.jpg`,
and the model and interactions in `docs/uml/`. Build one phase at a time on its
own git branch. Before coding a feature, create its `plan.md`, `requirements.md`,
and `validation.md` under `specs/YYYY-MM-DD-feature-name/` and get approval.

## Phase 1 — App shell and Home
- [x] Remove the Expo template example code with `npm run reset-project`.
- [x] Add the Home, Menu, and My Bookings tabs.
- [x] Build the Home screen with restaurant name, photo, opening hours, and
      “Book a table” and “View menu” buttons, following the wireframe.
- [x] Use high-contrast styling, readable text, and buttons at least 56 pixels
      high.
- [x] Check that the tabs and both Home buttons open the expected screens.

## Phase 2 — Menu list
- [x] Add bundled mock `MenuItem` data and local photos.
- [x] Show menu items grouped by category, with photo, name, and price in UZS.
- [x] Check that every item has a visible price and category and that the list
      follows the menu wireframe.

## Phase 3 — Dish details
- [x] Open a dish details screen from a menu item.
- [x] Show its photo, name, description when present, and price in UZS.
- [x] Check that guests can return to the menu.

## Phase 4 — Booking form
- [ ] Build the booking form for date, time, party size, guest name, and phone.
- [ ] Provide date and time choices within configured opening hours.
- [ ] Check required fields, valid dates and times, and positive party size.

## Phase 5 — Availability and retry
- [ ] Add bundled mock table data following the `Table` class.
- [ ] Find a free table with enough seats for the party at the selected date
      and time.
- [ ] Show an unavailable result when no table matches and let the guest return
      to choose another time.
- [ ] Check both available and full time slots and the party-size/table-capacity
      rule.

## Phase 6 — Optional pre-order
- [ ] Let the guest add a pre-order after a table is found, or skip it.
- [ ] Show menu items with quantity controls and an order total in UZS.
- [ ] Prevent a pre-order when the booking is less than two hours in the future;
      allow the guest to continue without one.
- [ ] Check that quantities and subtotals update correctly and the two-hour
      cutoff is enforced.

## Phase 7 — Confirmation and local saving
- [ ] Create a confirmed `Booking` with its selected table and optional
      pre-order.
- [ ] Generate and show a confirmation number.
- [ ] Save the booking and its optional order items on the device with
      AsyncStorage.
- [ ] Make clear that the confirmation is stored on this device; it is not sent
      to the restaurant.
- [ ] Check that the confirmation appears after saving and remains after
      restarting the app.

## Phase 8 — My Bookings
- [ ] Load locally saved bookings in the My Bookings tab.
- [ ] Show booking date, time, party size, confirmation number, and pre-order
      details when present.
- [ ] Check the empty state and a saved booking with and without a pre-order.

## Phase 9 — Booking details and cancellation
- [ ] Open a booking from My Bookings to see its details.
- [ ] Let the guest cancel a booking and update its local status.
- [ ] Check that a cancelled booking is shown as cancelled and is no longer
      treated as an active booking for availability.

## Future work
- Send pre-orders to the kitchen and provide staff or manager screens.
- Online payment, reviews, loyalty points, login/accounts, push notifications,
  and delivery are outside the first version.
