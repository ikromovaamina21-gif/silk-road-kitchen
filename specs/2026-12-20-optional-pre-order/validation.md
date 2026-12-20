# Phase 6 validation: Optional pre-order

## Acceptance checks

- [x] The pre-order screen appears after successful table availability and is
      a distinct screen.
- [x] Every bundled menu item is available, grouped by category as in the
      Menu, including main dishes and salads.
- [x] Every quantity starts at 0. Minus and plus controls are at least 56 px
      high; minus cannot reduce a quantity below 0.
- [x] Items at quantity 0 are not included in the pre-order.
- [x] An order item's subtotal equals its menu price multiplied by quantity.
- [x] The pre-order total updates with quantity changes and is shown in UZS.
- [x] Kitchen start time is arrival time minus the longest preparation time
      among selected dishes, and the screen displays
      `The kitchen will start cooking at HH:MM`.
- [x] A booking exactly two hours in the future is eligible for pre-ordering.
- [x] A booking less than two hours in the future cannot have a pre-order, but
      `Skip` remains available.
- [x] Main scenario calculation: Friday 25 Dec, 19:00, 4 guests, 1 Tashkent plov and 2
      Achichuk salads gives a total of 115 000 UZS and a kitchen start time of
      18:00.
- [x] `Skip` continues without a pre-order.
- [x] `Continue` continues with selected order items and excludes all
      zero-quantity items.
- [ ] After Continue or Skip, the booking screen shows the date, time, guest
      count, guest name, phone, and table. Continue also shows each chosen dish
      and quantity, the UZS total, and kitchen start time; Skip shows
      `No pre-order`. Verify the reported scenario: 1 Tashkent plov and 2
      Achichuk salads total 115 000 UZS, with cooking starting at 18:00 for a
      19:00 arrival.
- [ ] The flow follows the wireframes and UML class diagram in `docs/` (manual visual review remains).
- [x] `npx tsc --noEmit` passes (`npx.cmd tsc --noEmit` on this PowerShell environment).

## Merge criteria

Implementation checks and TypeScript pass. Before merging, manually verify
the screen in the app, including quantity changes, the exact two-hour and
under-two-hour cases, both Skip and Continue paths, and the visual match with
the wireframes and UML diagrams.
