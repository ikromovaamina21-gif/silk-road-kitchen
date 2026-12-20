# Phase 3 validation: Dish details

## Acceptance checks

- [ ] Tapping the whole menu item card opens details for the selected dish.
- [ ] The screen shows the selected dish's large photo, name, category,
      description, price in UZS, and preparation time.
- [ ] Prices use a space thousands separator and `UZS` suffix, such as
      `65 000 UZS`.
- [ ] Preparation time is shown in the form `Ready in 60 min`.
- [ ] Text is at least 16 pt, and the dish name is larger than the other
      detail text.
- [ ] The tab bar remains visible on the details screen.
- [ ] A `Back to menu` button at least 56 px high returns to the menu.
- [ ] Several menu items can be opened and each shows its own information.
- [ ] No `Add to pre-order` button appears in this phase.
- [ ] The screen follows the relevant wireframe and adds no dependency absent
      from `specs/tech-stack.md`.
- [ ] `npx tsc --noEmit` passes.

## Merge criteria

All acceptance checks pass. Visually review the details screen against
`docs/wireframes/wireframes.jpg`, and verify guests can open several dishes
from the menu and return using `Back to menu`.
