export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export class Booking {
  constructor(
    public id: string,
    public date: string,
    public time: string,
    public tableId: string,
    public status: BookingStatus,
  ) {}
}
