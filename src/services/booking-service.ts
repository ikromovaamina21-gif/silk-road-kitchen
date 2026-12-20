import { existingBookings, tables } from '../data/tables';
import { Table } from '../models/table';
import { Booking } from '../models/booking';
import { getSavedBookings } from './booking-storage';

export class BookingService {
  static async loadSavedBookings(): Promise<void> {
    const saved = await getSavedBookings();
    const localBookings = saved.map((booking) => new Booking(
      booking.id,
      booking.date,
      booking.time,
      `table-${booking.tableNumber}`,
      booking.status,
    ));
    Table.setBookings([...existingBookings, ...localBookings]);
  }

  static findFreeTable(date: string, time: string, guests: number): Table | undefined {
    return tables
      .filter((table) => table.seats >= guests && table.isFree(date, time))
      .sort((first, second) => first.seats - second.seats || first.number - second.number)[0];
  }
}
