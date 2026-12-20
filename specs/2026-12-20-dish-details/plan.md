# Phase 3 plan: Dish details

## Task groups

1. **Connect menu cards to dish details**
   - Make the whole menu item card open the matching dish details screen.
   - Pass or resolve the selected bundled `MenuItem` by its id.

2. **Build the dish details screen**
   - Show a large photo, name, category, description, UZS price, and
     preparation time using the existing bundled menu data.
   - Format preparation time as `Ready in 60 min` and prices like
     `65 000 UZS`.
   - Use readable text of at least 16 pt, with the dish name larger.
   - Keep the tab bar visible and provide a `Back to menu` button at least
     56 px high.

3. **Review the phase**
   - Review the dish details screen against the wireframe and confirm the
     menu card navigation and return button work.
   - Run `npx tsc --noEmit` and resolve any errors before merge.
