# Phase 5 plan: Availability and retry

## Task groups

1. **Add the table and existing booking data**
   - Add bundled table data for tables 1–8 with capacities 2, 2, 4, 4, 4, 6,
     6, and 8.
   - Add existing booking data that occupies every table on Friday 25 Dec at
     20:00 and leaves the same day at 19:00 available for four guests.

2. **Implement table availability in the booking model and service**
   - Implement `Table.isFree(date, time)` so only `requested` and `confirmed`
     bookings at the same date and time occupy a table.
   - Implement `BookingService.findFreeTable(date, time, guests)` to return
     the smallest free table with enough seats, or no table when none matches.

3. **Connect the booking form to the availability result and retry flow**
   - Check availability when the guest continues with valid booking details.
   - When a table is found, continue the existing booking flow with the
     selected table.
   - When no table is found, show a clear unavailable message and up to three
     nearest free times on the same day as large buttons.
   - Recheck availability when a suggested time is selected. Keep the entered
     booking details when returning to the form with `Choose another time`.

4. **Review the phase**
   - Check the available, unavailable, suggested-time, and oversized-party
     cases in `validation.md`.
   - Review the flow against `docs/wireframes/user-flow.jpg`,
     `docs/wireframes/wireframes.jpg`, and the UML diagrams in `docs/uml/`.
   - Run `npx tsc --noEmit` and resolve any errors before merge.
