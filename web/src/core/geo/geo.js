import { create } from 'zustand';

/** المسافة بين نقطتين بالكيلومتر (معادلة هافرساين). */
export function distanceKm(a, b) {
  if (!a || !b) return null;
  const R = 6371;
  const rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function formatKm(km) {
  if (km == null) return '';
  if (km < 1) return `${Math.round(km * 1000).toLocaleString('ar-EG')} م`;
  return `${km.toFixed(1).replace('.', '٫').replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d])} كم`;
}

/**
 * موقع المستخدم الحالي. يُطلب بضغطة زر فقط (لا طلب تلقائي)، ويبقى في الذاكرة ولا يُرسل لأي خادم.
 * status: idle | asking | ok | denied | error | unsupported
 */
export const useLocationStore = create((set) => ({
  coords: null,
  status: 'idle',
  request: () => {
    if (!('geolocation' in navigator)) return set({ status: 'unsupported' });
    set({ status: 'asking' });
    navigator.geolocation.getCurrentPosition(
      (pos) => set({ coords: { lat: pos.coords.latitude, lng: pos.coords.longitude }, status: 'ok' }),
      (err) => set({ status: err.code === 1 ? 'denied' : 'error' }),
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 },
    );
  },
}));

export const locationMessage = {
  denied: 'لم يتم السماح بالوصول للموقع. فعّل الإذن من إعدادات المتصفح ثم أعد المحاولة.',
  error: 'تعذّر تحديد موقعك. تأكد من تشغيل GPS وحاول مرة أخرى.',
  unsupported: 'متصفحك لا يدعم تحديد الموقع.',
};
