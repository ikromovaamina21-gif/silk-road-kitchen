import AsyncStorage from '@react-native-async-storage/async-storage';

const storageKey = 'silk-road-kitchen.bookings';

export type SavedOrderItem = {
  menuItemId: string;
  name: string;
  quantity: number;
  price: number;
};

export type SavedBooking = {
  id: string;
  confirmationNumber: string;
  status: 'confirmed' | 'cancelled';
  date: string;
  time: string;
  guests: number;
  tableNumber: number;
  customerName: string;
  customerPhone: string;
  preOrderItems: SavedOrderItem[];
  total: number;
  kitchenStartTime: string | null;
  createdAt: string;
};

export async function getSavedBookings(): Promise<SavedBooking[]> {
  const value = await AsyncStorage.getItem(storageKey);
  if (!value) return [];

  const bookings: unknown = JSON.parse(value);
  if (!Array.isArray(bookings)) throw new Error('Saved bookings are invalid.');
  return bookings as SavedBooking[];
}

export async function saveBooking(booking: SavedBooking): Promise<void> {
  const bookings = await getSavedBookings();
  await AsyncStorage.setItem(storageKey, JSON.stringify([...bookings, booking]));
}

export async function updateBookingStatus(
  confirmationNumber: string,
  status: SavedBooking['status'],
): Promise<SavedBooking | undefined> {
  const bookings = await getSavedBookings();
  const booking = bookings.find((item) => item.confirmationNumber === confirmationNumber);
  if (!booking) return undefined;

  const updatedBooking = { ...booking, status };
  await AsyncStorage.setItem(storageKey, JSON.stringify(
    bookings.map((item) => item.confirmationNumber === confirmationNumber ? updatedBooking : item),
  ));
  return updatedBooking;
}

export async function getSavedBooking(confirmationNumber: string): Promise<SavedBooking | undefined> {
  const bookings = await getSavedBookings();
  return bookings.find((booking) => booking.confirmationNumber === confirmationNumber);
}
