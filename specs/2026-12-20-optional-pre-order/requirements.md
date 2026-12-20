# Phase 6 requirements: Optional pre-order

## Scope

After a table is found for a booking, let the guest optionally choose dishes
from the bundled menu and quantities for a pre-order. Show the order total in
UZS and when the kitchen should start cooking. The guest may skip pre-ordering
and continue the booking flow without one.

## Context

- The mission includes optional pre-ordering so the restaurant can prepare
  dishes for a guest's arrival. The first version saves pre-orders in the app;
  it does not send them to the kitchen.
- Roadmap Phase 6 calls for dish quantities, a UZS total, and the two-hour
  eligibility cutoff.
- The wireframe user flow has a distinct Pre-Order step after a successful
  availability check. The menu wireframe and existing menu data group dishes
  by category.
- The UML class diagram models `PreOrder` as containing `OrderItem`s and
  `OrderItem` as referring to a `MenuItem` with a quantity and `subtotal()`.
  `PreOrder` provides `total()` and `startCookingTime()`.
- Use all bundled menu items, including salads and drinks, grouped by their
  existing menu category. Use the existing Expo, React Native, Expo Router,
  TypeScript, and `StyleSheet` stack without adding a dependency.

## Decisions

- Show the pre-order screen only after availability succeeds. Include a
  `Skip` action that continues without a pre-order and a `Continue` action
  that continues with the selected dishes.
- Every menu item's quantity starts at 0. Quantity 0 means that item is not
  included in the pre-order. Provide large minus and plus buttons at least
  56 px high for quantity changes; quantity cannot fall below 0.
- Each selected dish produces an `OrderItem` with its `MenuItem` and quantity.
  `OrderItem.subtotal()` is the menu item's price multiplied by its quantity.
  `PreOrder.total()` sums the selected order item subtotals and is displayed
  in UZS.
- `PreOrder.kitchenStartTime()` is the booking arrival time minus the longest
  preparation time among the selected dishes. Show the result as
  `The kitchen will start cooking at HH:MM`.
- A pre-order is eligible only when the booking arrival time is at least two
  hours in the future. Exactly two hours is eligible. When it is sooner,
  block adding a pre-order and keep the option to skip and continue.
- Keep all pre-order data local to the app, consistent with the MVP's lack of
  backend or kitchen delivery.

## Out of scope

- Persisting or confirming bookings, booking details and cancellation, and
  sending pre-orders to the restaurant or kitchen.
- Menu editing, payments, authentication, new dependencies, or staff screens.
