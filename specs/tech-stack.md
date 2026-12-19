# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early and keep the code clear. |
| Framework | React Native with **Expo** | One codebase for Android and iPhone. |
| Navigation | Expo Router (file-based, tabs) | Comes with the Expo template and supports the Home, Menu, and My Bookings flow. |
| Data | Bundled mock data in TypeScript files and local image assets | The first version has no server. Menu items, photos, tables, and opening times come from the app bundle. |
| Saving bookings | `@react-native-async-storage/async-storage` | Persist a small collection of bookings on the guest's device. Use `npx expo install @react-native-async-storage/async-storage` to install the Expo-compatible version. |
| Styling | React Native `StyleSheet` | Use a high-contrast layout, large readable text, and buttons at least 56 pixels high. Brand colors have not been chosen. |

Bookings and confirmation numbers are local to the device. They are not shared
with the restaurant or with another device. AsyncStorage is persistent,
asynchronous, unencrypted key-value storage, so it is suitable for this small
amount of app data but not for secrets.

## Data model
The model follows the class diagram in `docs/uml/`. Every class has an `id`.

- **Customer**: `id`, `name`, `phone`.
- **Table**: `id`, `number`, `seats`; `isFree(date, time)` checks for a booking
  at that date and time.
- **Booking**: `id`, `date`, `time`, `numberOfGuests`, `confirmationNumber`,
  `status`, `customerId`, `tableId`, and an optional `preOrderId`; operations
  include confirming and cancelling the booking.
- **MenuItem**: `id`, `name`, `price`, `category`, and optional `description`
  and `image`.
- **PreOrder**: `id`, `total`, `startCookingTime`, and `bookingId`.
- **OrderItem**: `id`, `quantity`, `subtotal`, `preOrderId`, and `menuItemId`.

Each pre-order belongs to one booking and contains its chosen order items. A
booking may have no pre-order. The pre-order and its items remain on the device;
the app does not send them to the kitchen in this version.

## Booking and availability rules
- A table is free when it has enough seats for the party and no booking exists
  for the same date and time.
- If no table is free, the guest can return to the booking form and choose
  another time.
- Booking dates and times must be valid and within the restaurant's configured
  opening hours. The actual hours are mock data and must not be guessed in the
  implementation.
- Pre-ordering is optional. A pre-order can be added only when the booking is
  at least two hours in the future.
- A confirmed booking gets a confirmation number and is saved with its optional
  pre-order on the same device. Cancellation updates its local status.

## Running the app
- `npx expo start`, then scan the QR code with Expo Go, or press `w` to open the
  app in a web browser.

## What we are not using
- No backend server or shared database in the first version.
- No authentication or guest accounts.
- No payment, push notification, or restaurant messaging service.
- No kitchen delivery of pre-orders in the first version.
