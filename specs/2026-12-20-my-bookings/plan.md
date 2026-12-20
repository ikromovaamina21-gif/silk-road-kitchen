# Plan: My Bookings

1. **Read saved bookings**
   - Reuse the existing AsyncStorage booking data and model.
   - Load the saved bookings when the My Bookings screen opens and handle an
     empty collection.

2. **Order and present bookings**
   - Put upcoming bookings first in date/time order, followed by past bookings
     in reverse date/time order.
   - Show confirmation number, date, time, guest count, and either the saved
     pre-order total in UZS or `No pre-order`.
   - Match the My Bookings wireframe with high contrast and large readable text.

3. **Add the empty state action**
   - Show `You have no bookings yet` when the saved collection is empty.
   - Add a large `Book a table` button that opens the existing booking flow.

4. **Check the feature**
   - Run `npx tsc --noEmit`.
   - Manually check the empty state and populated bookings, including the SRK
     example with 1 plov and 2 salads and a booking without a pre-order.
