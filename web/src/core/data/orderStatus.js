const STATUS = {
  pending: { label: 'قيد الانتظار', tone: 'warning' },
  new: { label: 'جديد', tone: 'accent' },
  confirmed: { label: 'تم التأكيد', tone: 'accent' },
  preparing: { label: 'جارٍ التجهيز', tone: 'warning' },
  ready: { label: 'جاهز للاستلام', tone: 'success' },
  completed: { label: 'مكتمل', tone: 'neutral' },
  done: { label: 'مكتمل', tone: 'neutral' },
  cancelled: { label: 'ملغي', tone: 'danger' },
};

export const describeOrderStatus = (status) => STATUS[status] || { label: status || 'غير محدد', tone: 'neutral' };

export function formatOrderDate(timestamp) {
  if (!timestamp?.toDate) return '—';
  return new Intl.DateTimeFormat('ar-EG', { dateStyle: 'short', timeStyle: 'short' }).format(timestamp.toDate());
}