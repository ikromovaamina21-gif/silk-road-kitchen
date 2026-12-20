import { Booking } from '../models/booking';
import { Table } from '../models/table';

export const tables = [
  new Table('table-1', 1, 2),
  new Table('table-2', 2, 2),
  new Table('table-3', 3, 4),
  new Table('table-4', 4, 4),
  new Table('table-5', 5, 4),
  new Table('table-6', 6, 6),
  new Table('table-7', 7, 6),
  new Table('table-8', 8, 8),
];

export const existingBookings = tables.map(
  (table, index) =>
    new Booking(`existing-${index + 1}`, '2026-12-25', '20:00', table.id, 'confirmed'),
);

Table.setBookings(existingBookings);
