import type { MenuItem } from '../data/menu-items';

export class OrderItem {
  constructor(public id: string, public menuItem: MenuItem, public quantity: number) {}

  subtotal(): number {
    return this.menuItem.price * this.quantity;
  }
}
