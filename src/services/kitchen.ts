import type { SavedOrderItem } from './booking-storage';

const notifications: SavedOrderItem[][] = [];

export class Kitchen {
  static notify(preOrder: { items: SavedOrderItem[] }) {
    notifications.push(preOrder.items.map((item) => ({ ...item })));
  }

  static recordedNotifications(): SavedOrderItem[][] {
    return notifications.map((items) => items.map((item) => ({ ...item })));
  }
}
