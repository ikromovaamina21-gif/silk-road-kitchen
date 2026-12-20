# Phase 2 validation: Menu list

## Acceptance checks

- [ ] The menu contains all ten specified items with the agreed category,
      price, and preparation time data.
- [ ] Every item's one-line description is visible directly below its name.
- [ ] Every item has a bundled local photo, and each category uses a distinct
      placeholder image for salads, main dishes, soups, and drinks.
- [ ] Categories appear in this order: Salads, Main dishes, Soups, Drinks.
- [ ] The Menu list wireframe is followed, with each item visibly showing its
      category grouping, photo, name, description, and price.
- [ ] Every price is displayed in UZS with a space thousands separator, such
      as `65 000 UZS`.
- [ ] Menu text and prices are at least 16 pt and readable for older guests.
- [ ] The Menu tab opens the menu list.
- [ ] The Home “View menu” button opens the same menu list.
- [ ] The implementation follows the current Expo and React Native project
      patterns and adds no dependency absent from `specs/tech-stack.md`.
- [ ] `npx tsc --noEmit` passes.

## Merge criteria

All acceptance checks pass, and the menu list can be opened through both
specified navigation paths. Review the Menu screen in the running app against
`docs/wireframes/wireframes.jpg`.
