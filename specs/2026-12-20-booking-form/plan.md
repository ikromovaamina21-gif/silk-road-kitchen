# Phase 4 plan: Booking form

## Task groups

1. **Connect Home to the booking form**
   - Make Home's `Book a table` action open the booking form.
   - Keep the Home, Menu, and My Bookings tab bar visible.

2. **Build the booking form controls**
   - Add a date list for today through 30 days ahead, with no free typing.
   - Add selectable time buttons every 30 minutes from 11:00 through 21:30.
   - Add a large minus/plus guest stepper from 1 to 10, defaulting to 2.
   - Add required guest name and phone fields.
   - Validate the phone in the `+998 XX XXX XX XX` format.
   - Show a clear error under every missing or invalid field.

3. **Gate the phase action on valid input**
   - Add a `Continue` button at least 56 px high with 18 pt text.
   - Keep it disabled until every required value is valid.
   - On press, validate the form only; do not search tables or show an
     availability result in this phase.

4. **Review the phase**
   - Check the specified successful and error cases and review the form
     against `docs/wireframes/wireframes.jpg`.
   - Run `npx tsc --noEmit` and resolve any errors before merge.
