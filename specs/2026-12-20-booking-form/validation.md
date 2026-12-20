# Phase 4 validation: Booking form

## Acceptance checks

- [ ] Home's `Book a table` action opens the form, and the tab bar remains
      visible.
- [ ] All date choices from today through 30 days ahead are visible in a
      wrapping grid without horizontal scrolling; labels are readable and do
      not allow free typing.
- [ ] Time buttons are available every 30 minutes from 11:00 through 21:30.
- [ ] Guest count starts at 2; minus and plus change it within the 1–10
      limits.
- [ ] Guest name and phone are required. Both `+998 90 123 45 67` and
      `+998901234567` are accepted, and the phone error clears as soon as a
      valid number is entered.
- [ ] No errors show on first display. Missing or invalid date, time, name,
      or phone shows a clear message after Continue is pressed or the relevant
      text field is left; invalid guest count cannot be selected.
- [ ] `Continue` is at least 56 px high, uses 18 pt text, can be pressed with
      incomplete details to reveal errors, and accepts only a complete form.
- [ ] With valid details for 4 guests on Friday at 19:00, pressing `Continue`
      shows the selected date, time, guest count, name, and phone without
      checking table availability.
- [ ] The form follows the booking screen in
      `docs/wireframes/wireframes.jpg` and the Home-to-booking flow in
      `docs/wireframes/user-flow.jpg`.
- [ ] `npx tsc --noEmit` passes.

## Merge criteria

All acceptance checks pass. Review the form against the wireframe and verify
the Home entry point, field errors, guest-count limits, and validation-only
Continue behavior before merging.
