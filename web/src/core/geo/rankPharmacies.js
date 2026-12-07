import { distanceKm } from './geo';

/**
 * ترتيب الصيدليات حسب القرب من المستخدم، ومعرفة توفر دواء محدد في كل واحدة.
 * - coords: موقع المستخدم أو null
 * - offersOf: دالة تعيد عروض الدواء المختار (أو null لعدم اختيار دواء)
 * الترتيب: المتوفر أولًا (عند اختيار دواء) ثم الأقرب، وبدون إحداثيات في النهاية.
 */
export function rankPharmacies({ pharmacies, coords, offers, radiusKm }) {
  const offerMap = offers ? new Map(offers.map((o) => [o.pharmacyId, o])) : null;
  let list = pharmacies.map((p) => {
    const distance = coords && p.geo ? distanceKm(coords, p.geo) : null;
    const offer = offerMap ? offerMap.get(p.id) || null : undefined;
    const state = offerMap ? (offer && offer.stock !== 'out' ? offer.stock : 'out') : null;
    return { pharmacy: p, distance, offer, state };
  });
  if (radiusKm && coords) list = list.filter((r) => r.distance != null && r.distance <= radiusKm);
  const rank = (r) => (r.state === 'available' ? 0 : r.state === 'low' ? 1 : r.state === 'out' ? 2 : 0);
  return list.sort((a, b) => {
    if (offerMap && rank(a) !== rank(b)) return rank(a) - rank(b);
    if (a.distance == null && b.distance == null) return a.pharmacy.name.localeCompare(b.pharmacy.name, 'ar');
    if (a.distance == null) return 1;
    if (b.distance == null) return -1;
    return a.distance - b.distance;
  });
}
