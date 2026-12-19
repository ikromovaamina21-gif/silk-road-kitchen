# Phase 1 validation

## Acceptance checks

- [ ] `npm run reset-project` has removed the Expo template example code while
      leaving a runnable Expo project.
- [ ] Home, Menu, and My Bookings tabs are present and open their expected
      screens.
- [ ] Home shows the restaurant name, bundled placeholder photo, and
      “Open daily 11:00–23:00”.
- [ ] Home has “Book a table” and “View menu” buttons with the exact labels.
- [ ] “Book a table” opens the booking entry screen; “View menu” opens Menu.
- [ ] Home uses background `#FFF8F0`; primary buttons use `#B5452B` with white
      text.
- [ ] “Book a table” is a full-width button with `#B5452B` background and white
      text.
- [ ] “View menu” is a full-width outlined button with `#B5452B` border and
      text.
- [ ] Both Home buttons are at least 56 px high and use 18 pt text.
- [ ] The Home tab shows a house icon, Menu shows a book or menu icon, and My
      Bookings shows a calendar icon.
- [ ] The layout is readable with high contrast.
- [ ] Implementation follows the Phase 1 wireframes and introduces no
      unlisted dependencies.
- [ ] `npx tsc --noEmit` passes.

## Merge criteria

All acceptance checks pass, the app launches through the Expo workflow in
`specs/tech-stack.md`, and the changes stay within Phase 1 scope. Verify the
tabs and both Home buttons in the running app.
