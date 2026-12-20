export type PreOrderDraft = {
  included: boolean;
  total: number;
  itemCount: number;
  items: { menuItemId: string; name: string; quantity: number; price: number }[];
  kitchenStartTime?: string;
  date: string;
  time: string;
  guests: number;
  name: string;
  phone: string;
  table: number;
  seats: number;
};

let currentDraft: PreOrderDraft | null = null;

export function savePreOrderDraft(draft: PreOrderDraft) {
  currentDraft = draft;
}

export function takePreOrderDraft(): PreOrderDraft | null {
  const draft = currentDraft;
  currentDraft = null;
  return draft;
}
