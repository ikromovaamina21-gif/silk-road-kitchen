# Phase 2 plan: Menu list

## Task groups

1. **Add menu data and local photos**
   - Add the ten approved menu items as bundled TypeScript mock data.
   - Include each item's name, category, UZS price, one-line description, and
     preparation time in minutes.
   - Add simple bundled local placeholder photos for the menu items.
   - Keep category order as Salads, Main dishes, Soups, Drinks.

2. **Build the category-grouped menu UI**
   - Show each item under its category with its photo, name, and price formatted
     as in `65 000 UZS`.
   - Use text and price sizes of at least 16 pt and maintain readable contrast.
   - Follow the menu list wireframe and keep the implementation straightforward.

3. **Connect navigation to the menu list**
   - Make the Menu tab open the complete menu list.
   - Keep the Home screen's “View menu” button opening the same list.

4. **Review the phase**
   - Check the display of all ten menu items, category order, and placeholder
     photos against the requirements and wireframe.
   - Run `npx tsc --noEmit` and resolve any errors before merge.
