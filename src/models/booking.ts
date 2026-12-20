export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export type BookingDetails = {
  numberOfGuests?: number;
  confirmationNumber?: string;
  customerName?: string;
  customerPhone?: string;
  preOrderId?: string;
};

export class Booking {
  constructor(
    public id: string,
    public date: string,
    public time: string,
    public tableId: string,
    public status: BookingStatus,
    public details: BookingDetails = {},
  ) {}

  confirm(): void {
    this.status = 'confirmed';
  }

  cancel(): void {
    this.status = 'cancelled';
  }
}
