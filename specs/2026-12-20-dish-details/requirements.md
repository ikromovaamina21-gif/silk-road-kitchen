# Phase 3 requirements: Dish details

## Scope

Implement roadmap Phase 3: guests can tap any whole menu item card to open
that item's details, review the dish information, and return to the menu.
This phase does not add pre-order actions.

## Context

- The mission requires guests to browse menu items and view dish details.
- The existing menu data includes each dish's id, name, category, price,
  description, preparation time in minutes, and local image.
- Use Expo, React Native, Expo Router, the existing TypeScript menu data, and
  `StyleSheet`; do not add a dependency absent from `specs/tech-stack.md`.
- Follow `docs/wireframes/wireframes.jpg` and
  `docs/wireframes/user-flow.jpg`.
- Keep the code clear enough for a first-year student.

## Decisions

- Tapping anywhere on a menu item card opens details for that item.
- The details screen shows the item's large photo, name, category,
  description, price in UZS, and preparation time.
- Format prices with a space as the thousands separator and `UZS` suffix,
  such as `65 000 UZS`.
- Format preparation time as `Ready in 60 min`.
- Use readable text at least 16 pt; display the item name larger than other
  detail text.
- Show a `Back to menu` button at least 56 px high.
- Keep the tab bar visible on the details screen.
- Do not show an `Add to pre-order` button. Pre-order controls belong to
  Phase 6.

## Out of scope

- Pre-order controls, quantities, or totals.
- Booking, availability, saving, or backend behavior.
- New dependencies.
