# Phase 6 plan: Optional pre-order

## Task groups

1. **Define pre-order and order item behavior**
   - Add or adapt `OrderItem` and `PreOrder` models following the UML class
     diagram.
   - Keep each order item's menu item and quantity together; calculate its
     subtotal from the existing menu price.
   - Calculate the pre-order total and kitchen start time from selected dishes.

2. **Add the pre-order screen to the successful booking flow**
   - Navigate to a distinct pre-order screen after availability finds a table.
   - Show every bundled menu item grouped by category, with quantity starting
     at 0 and minus/plus controls at least 56 px high.
   - Update and show the total in UZS and the kitchen cooking start time as
     quantities change.

3. **Enforce eligibility and continue with or without an order**
   - Allow pre-ordering when arrival is at least two hours in the future;
     treat exactly two hours as eligible.
   - Prevent a pre-order within the two-hour cutoff while leaving `Skip`
     available.
   - Let `Skip` continue without a pre-order, and let `Continue` continue
     with the chosen nonzero-quantity order items.

4. **Review the phase**
   - Check quantity controls, category grouping, UZS totals, kitchen start
     time, the cutoff, and both continuation paths in `validation.md`.
   - Review the flow against `docs/wireframes/user-flow.jpg`,
     `docs/wireframes/wireframes.jpg`, and the UML diagrams in `docs/uml/`.
   - Run `npx tsc --noEmit` and resolve any errors before merge.
