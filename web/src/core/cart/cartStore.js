import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/** سلة العميل: تُحفظ في المتصفح. العنصر = دواء + صيدلية + سعر + كمية. */
export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      add: (item) =>
        set((s) => {
          const key = `${item.medicineId}:${item.pharmacyId}`;
          const found = s.items.find((i) => i.key === key);
          if (found) return { items: s.items.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i)) };
          return { items: [...s.items, { ...item, key, qty: 1 }] };
        }),
      setQty: (key, qty) =>
        set((s) => ({
          items: qty <= 0 ? s.items.filter((i) => i.key !== key) : s.items.map((i) => (i.key === key ? { ...i, qty } : i)),
        })),
      remove: (key) => set((s) => ({ items: s.items.filter((i) => i.key !== key) })),
      clear: () => set({ items: [] }),
      count: () => get().items.reduce((n, i) => n + i.qty, 0),
      total: () => get().items.reduce((n, i) => n + i.qty * i.price, 0),
    }),
    { name: 'cart' },
  ),
);
