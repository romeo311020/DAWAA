import { collection, getCountFromServer, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { db } from '../firebase';

/** مؤشرات وسجل نشاط الإدارة من Firestore. */
export async function fetchAdminOverview() {
  const [users, pharmacies, medicines, orders, audit] = await Promise.all([
    getCountFromServer(collection(db, 'users')),
    getCountFromServer(collection(db, 'pharmacies')),
    getCountFromServer(collection(db, 'medicines')),
    getCountFromServer(collection(db, 'orders')),
    getDocs(query(collection(db, 'audit_logs'), orderBy('createdAt', 'desc'), limit(6))),
  ]);

  return {
    stats: [
      { label: 'المستخدمون', value: users.data().count, icon: 'users' },
      { label: 'الصيدليات', value: pharmacies.data().count, icon: 'pharmacy' },
      { label: 'الأدوية', value: medicines.data().count, icon: 'pill' },
      { label: 'الطلبات', value: orders.data().count, icon: 'file' },
    ],
    activity: audit.docs.map((entry) => {
      const event = entry.data();
      return {
        id: entry.id,
        text: [event.action, event.targetType].filter(Boolean).join(' · '),
        time: event.createdAt?.toDate?.()
          ? new Intl.DateTimeFormat('ar-EG', { dateStyle: 'short', timeStyle: 'short' }).format(event.createdAt.toDate())
          : '—',
        icon: event.targetType === 'pharmacy' ? 'pharmacy' : event.targetType === 'user' ? 'user' : 'info',
      };
    }),
  };
}