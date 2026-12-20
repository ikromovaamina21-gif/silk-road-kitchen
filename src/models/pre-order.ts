import type { OrderItem } from './order-item';

export class PreOrder {
  constructor(
    public id: string,
    public bookingId: string,
    public orderItems: OrderItem[],
    public arrivalDate: string,
    public arrivalTime: string,
  ) {}

  total(): number {
    return this.orderItems.reduce((sum, item) => sum + item.subtotal(), 0);
  }

  kitchenStartTime(): string {
    const longestPreparation = Math.max(0, ...this.orderItems.map((item) => item.menuItem.preparationTimeMinutes));
    const [hours, minutes] = this.arrivalTime.split(':').map(Number);
    const start = new Date(`${this.arrivalDate}T00:00:00`);
    start.setHours(hours, minutes - longestPreparation, 0, 0);
    return `${String(start.getHours()).padStart(2, '0')}:${String(start.getMinutes()).padStart(2, '0')}`;
  }
}
