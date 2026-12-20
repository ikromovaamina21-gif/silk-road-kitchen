# Phase 5 requirements: Availability and retry

## Scope

Implement roadmap Phase 5: use bundled mock tables and existing bookings to
find a table for a booking's date, time, and party size. If no suitable table
is available, explain that clearly and let the guest retry with a suggested
time or return to the booking form with their details preserved.

## Context

- The mission requires guests to check table availability and choose another
  time when no suitable table is free.
- The Phase 5 roadmap calls for bundled table data, a free-table search, an
  unavailable result, and a way to return to choose another time.
- `docs/wireframes/user-flow.jpg` shows the availability decision and retry
  path. The user confirmed the sequence diagram also calls for suggesting
  another time when unavailable.
- The UML class diagram models `Table` with a number, seat count, and
  `isFree(date, time)` operation. The UML sequence diagram models searching
  availability through a `BookingService`.
- Use the existing Expo, React Native, Expo Router, TypeScript, and
  `StyleSheet` stack. Do not add a dependency absent from
  `specs/tech-stack.md`.

## Decisions

- The bundled tables are: table 1 has 2 seats; table 2 has 2; tables 3, 4,
  and 5 have 4 each; tables 6 and 7 have 6 each; and table 8 has 8.
- Add a few bundled existing bookings so all tables are occupied on Friday
  25 Dec at 20:00. Keep Friday 25 Dec at 19:00 free for four guests.
- A table is occupied only by a booking with status `requested` or
  `confirmed` at the same date and time. A `cancelled` booking does not block
  its table.
- `BookingService.findFreeTable(date, time, guests)` finds a free table with
  enough seats and chooses the smallest such table. `Table.isFree(date,
  time)` implements the table-level check.
- When no suitable table is available, show a message such as
  `Sorry, no table for 4 guests at 20:00`.
- Show up to three nearest free times on the same day as large buttons. Use
  the booking form's existing configured time choices, exclude the selected
  time, and order alternatives by their time distance from the selected time.
  A free suggested time must have a free table for the current party size.
- Tapping a suggested time updates the selected time and checks availability
  again. A `Choose another time` button returns to the booking form with the
  entered details kept.
- The no-table result must also handle party sizes larger than every table
  with a clear message and any free same-day suggestions that can be offered.
- The unavailable result's action buttons must be at least 56 px high with
  text at least 18 pt, following the high-contrast and readable app styling.

## Out of scope

- Pre-orders, booking confirmation numbers, local persistence, and booking
  management (later roadmap phases).
- Changes to opening hours or the booking form's configured time choices.
- New dependencies, backend behavior, or staff-facing screens.
