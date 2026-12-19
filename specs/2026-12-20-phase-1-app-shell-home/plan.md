# Phase 1 plan: App shell and Home

## Task groups

1. **Reset the Expo template**
   - Run `npm run reset-project` to remove the Expo template example code, as
     listed in the roadmap.
   - Keep the project on the existing TypeScript, React Native, Expo, Expo
     Router, and React Native `StyleSheet` stack.

2. **Add the tab app shell**
   - Add Home, Menu, and My Bookings tabs using Expo Router.
   - Give Home a house icon, Menu a book or menu icon, and My Bookings a
     calendar icon.
   - Draw the icons with React Native views and `StyleSheet`; do not add a
     dependency for them.
   - Follow the tab layout shown in `docs/wireframes/wireframes.jpg`.

3. **Build the Home screen**
   - Show the restaurant name, a temporary bundled placeholder photo, and
     “Open daily 11:00–23:00”.
   - Add “Book a table” and “View menu” buttons with the exact labels.
   - Use background `#FFF8F0`. Make “Book a table” a full-width button with
     `#B5452B` background and white text.
   - Make “View menu” a full-width outlined button with `#B5452B` border and
     text.
   - Make both buttons at least 56 px high with 18 pt text, and use readable,
     high-contrast styling.

4. **Wire and review navigation**
   - Make the tabs open their expected screens.
   - Make “Book a table” open the booking entry screen and “View menu” open
     the Menu tab, following the user flow in `docs/wireframes/user-flow.jpg`.
