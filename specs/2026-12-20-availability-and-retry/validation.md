# Phase 5 validation: Availability and retry

## Acceptance checks

- [ ] Bundled tables have numbers 1–8 and seat capacities 2, 2, 4, 4, 4, 6,
      6, and 8.
- [ ] `Table.isFree(date, time)` treats only `requested` and `confirmed`
      bookings at the same date and time as occupying a table. A cancelled
      booking does not block it.
- [ ] `BookingService.findFreeTable(date, time, guests)` chooses the smallest
      free table with enough seats.
- [ ] Friday 25 Dec at 19:00 for 4 guests finds a table.
- [ ] Friday 25 Dec at 20:00 for 4 guests shows a clear no-table message and
      suggested free times.
- [ ] Up to three nearest free times on the same day are shown as large
      buttons. Each suggestion has a free table for the current party size.
- [ ] Tapping a suggested time updates the booking time and checks availability
      again.
- [ ] `Choose another time` returns to the booking form with the guest's
      entered details preserved.
- [ ] A party of 10 receives a clear no-table message because no table has
      enough seats.
- [ ] Availability result buttons are at least 56 px high and use text at
      least 18 pt.
- [ ] The flow follows the wireframes and the class and sequence diagrams in
      `docs/`.
- [ ] `npx tsc --noEmit` passes.

## Merge criteria

All acceptance checks pass. Verify both successful and unavailable flows,
that cancelled bookings do not block a table, and that retry actions preserve
the booking details and recheck the selected time before merging.
