# Phase 2 requirements: Menu list

## Scope

Implement roadmap Phase 2: add the approved bundled menu data and local
placeholder photos, then show all items in category groups on the Menu screen.
The Home “View menu” button and Menu tab both open this list. This phase does
not include dish detail screens, booking, or pre-order interactions.

## Context

- The mission requires guests to browse the menu with photos and prices in UZS.
- The tech stack calls for bundled mock data in TypeScript and local image
  assets, using Expo, React Native, and `StyleSheet`.
- Follow the menu list in `docs/wireframes/wireframes.jpg` and navigation in
  `docs/wireframes/user-flow.jpg`.
- Keep the code clear enough for a first-year student and do not add libraries
  absent from `specs/tech-stack.md`.

## Decisions

- Include these items, in the specified category order:

  | Category | Item | Price | Preparation time |
  |---|---|---:|---:|
  | Salads | Achichuk salad | 25 000 UZS | 10 min |
  | Salads | Shakarob salad | 25 000 UZS | 10 min |
  | Salads | Vegetable salad | 30 000 UZS | 10 min |
  | Main dishes | Tashkent plov | 65 000 UZS | 60 min |
  | Main dishes | Lagman | 50 000 UZS | 25 min |
  | Main dishes | Manti (5 pcs) | 45 000 UZS | 40 min |
  | Main dishes | Shashlik | 40 000 UZS | 20 min |
  | Soups | Shurpa | 40 000 UZS | 30 min |
  | Drinks | Green tea (pot) | 15 000 UZS | 5 min |
  | Drinks | Compote | 12 000 UZS | 5 min |

- Give each item a short, one-line description. The exact descriptions may be
  written during implementation.
- Use four simple bundled local placeholder images, with a distinct image for
  each category: salads, main dishes, soups, and drinks. Items in the same
  category may share that category's placeholder.
- Show every item's category, photo, name, one-line description, and price in
  the list. Show the description directly below the item name. Format prices
  with a space as the thousands separator and the `UZS` suffix, for example
  `65 000 UZS`.
- Store preparation time in minutes with the bundled item data for later menu
  and pre-order flows. The Phase 2 list does not need to display it.
- Use readable text and prices of at least 16 pt for older guests.
- Both the Menu tab and the Home “View menu” button open this same list.

## Model note

The current `MenuItem` definition in `specs/tech-stack.md` has `id`, `name`,
`price`, `category`, and optional `description` and `image`, but no preparation
time. Add a clearly named preparation-time field in minutes to the menu data
model when implementing this phase so the supplied menu data can be represented.

## Out of scope

- Dish detail screen and item-specific navigation.
- Booking, availability, pre-order controls, or persistence.
- Backend services, payments, or new dependencies.
