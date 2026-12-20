# Phase 4 requirements: Booking form

## Scope

Implement roadmap Phase 4: guests can enter valid booking details in a
tabbed booking form launched from Home. `Continue` validates the form only.
Finding a free table and handling a full time slot are Phase 5 work.

## Context

- The mission requires guests to enter booking details and check availability
  in the overall booking flow.
- The Phase 4 roadmap calls for date, time, party size, guest name, and phone
  fields with valid choices within configured opening hours.
- `docs/wireframes/wireframes.jpg` shows the booking form in the tabbed app;
  `docs/wireframes/user-flow.jpg` connects Home's booking action to the form
  and then to availability checking.
- The UML models guest name and phone on `Customer`, and booking date, time,
  and guest count on `Booking`. This phase collects the values without
  creating or saving a Booking.
- Use the existing Expo, React Native, Expo Router, TypeScript, and
  `StyleSheet` stack. Do not add a dependency absent from
  `specs/tech-stack.md`.

## Decisions

- Fields are date, time, number of guests, guest name, and phone number.
- Date choices show today and each of the next 30 calendar days as a visible,
  wrapping grid. Show a readable label such as `Fri 25 Dec`; users cannot
  type a date or need to scroll sideways to find a date.
- Time choices are large buttons at 30-minute intervals from 11:00 through
  21:30 inclusive. The restaurant closes at 23:00, leaving 1.5 hours after
  the final booking time. These choices are the configured hours for this
  form; do not add or infer other opening-hour data.
- Guest count uses a large `-` / `+` stepper, starts at 2, and is limited to
  1 through 10.
- Guest name and phone are required. Phone must contain country code +998
  followed by nine digits. It accepts either no spaces or spaces in the
  `+998 XX XXX XX XX` grouping (for example, `+998 90 123 45 67` or
  `+998901234567`).
- Show a clear field-level error under each missing or invalid value after
  the guest presses Continue or leaves the relevant text field. Do not show
  errors on first display.
- `Continue` is at least 56 px high and its text is 18 pt. It can be pressed
  while the form is incomplete so it can reveal errors. Pressing it accepts
  valid details only and shows the entered date, time, guest count, name, and
  phone on the screen; it does not search for a table or navigate to an
  availability result. A phone error clears as soon as the phone is valid.
- Home's `Book a table` action opens this form, and the tab bar stays visible.
- Follow the wireframes' simple form layout and high-contrast, readable style.

## Out of scope

- Table data, availability checks, unavailable results, and retry flow
  (Phase 5).
- Pre-orders, confirmation numbers, persistence, and booking management.
- New dependencies or backend behavior.
