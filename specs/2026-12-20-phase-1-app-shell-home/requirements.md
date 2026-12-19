# Phase 1 requirements: App shell and Home

## Scope

Implement roadmap Phase 1 only: remove Expo template example code, add Home,
Menu, and My Bookings tabs, build the Home screen, and connect its two buttons
to the expected destinations. This phase establishes the app shell and Home
experience; later roadmap phases build the menu and booking flows.

## Context

- The mission is to help guests browse the restaurant menu and arrange a table.
- The app is an Expo React Native app using TypeScript and Expo Router.
- The first version has no staff or manager screens.
- Follow the Home, tabs, and navigation shown in
  `docs/wireframes/wireframes.jpg` and `docs/wireframes/user-flow.jpg`.
- Keep code simple and readable for a first-year student.

## Decisions

- Use the restaurant opening-hours text **“Open daily 11:00–23:00”** supplied
  for the Home wireframe.
- Use a temporary bundled placeholder photo on Home.
- Use background color `#FFF8F0`.
- The “Book a table” button must span the available content width, be at least
  56 px high, use 18 pt text, and have a `#B5452B` background with white text.
- The “View menu” button must span the available content width, be at least
  56 px high, use 18 pt text, and have a `#B5452B` outline and text.
- Use the exact button labels **“Book a table”** and **“View menu”**.
- Show a house icon for Home, a book or menu icon for Menu, and a calendar icon
  for My Bookings. Draw these icons with React Native views and `StyleSheet`
  without adding a dependency.
- Include `npm run reset-project` as specified by roadmap Phase 1.
- Use only libraries and tools already listed in `specs/tech-stack.md`.
- The Bookings tab is labeled **“My Bookings”** in the roadmap and mission;
  preserve that wording in the app shell.

## Out of scope

- Implementing menu data, menu item details, booking forms, availability,
  pre-orders, confirmation, or local booking storage; these belong to later
  roadmap phases.
- Adding a backend, authentication, payment, push notifications, or staff
  screens.
