import type { Booking } from './booking';

export class Table {
  private static bookings: Booking[] = [];

  static setBookings(bookings: Booking[]) {
    Table.bookings = bookings;
  }

  constructor(
    public id: string,
    public number: number,
    public seats: number,
  ) {}

  isFree(date: string, time: string): boolean {
    return !Table.bookings.some(
      (booking) =>
        booking.tableId === this.id &&
        booking.date === date &&
        booking.time === time &&
        (booking.status === 'requested' || booking.status === 'confirmed'),
    );
  }
}
