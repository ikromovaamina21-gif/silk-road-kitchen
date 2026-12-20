import { tables } from '../data/tables';
import type { Table } from '../models/table';

export class BookingService {
  static findFreeTable(date: string, time: string, guests: number): Table | undefined {
    return tables
      .filter((table) => table.seats >= guests && table.isFree(date, time))
      .sort((first, second) => first.seats - second.seats || first.number - second.number)[0];
  }
}
