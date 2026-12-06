import { lazy, Suspense } from 'react';
import { ar } from '../../core/i18n/ar';
import { ROLES } from '../../core/auth/authStore';
import { RequireRole } from '../../core/guards/RequireRole';
import { PanelLayout } from '../../layouts/PanelLayout';
import { ComingSoon } from '../../shared/components/ComingSoon';
import { Skeleton } from '../../shared/components/Skeleton';

const PharmacyHome = lazy(() => import('./PharmacyHome'));

const links = [
  { to: '/pharmacy', label: 'الرئيسية', icon: '📊', end: true },
  { to: '/pharmacy/inventory', label: 'المخزون', icon: '📦' },
  { to: '/pharmacy/orders', label: 'الطلبات', icon: '🧾' },
  { to: '/pharmacy/profile', label: 'بيانات الصيدلية', icon: '🏥' },
];

const soon = (path, title) => ({ path, element: <ComingSoon title={title} phase="المرحلة 5" /> });

/** مسارات لوحة الصيدلية: محمية بدور pharmacy فقط (يُمنح بعد موافقة الإدارة). */
export const pharmacyRoutes = {
  path: '/pharmacy',
  element: (
    <RequireRole allow={[ROLES.PHARMACY]}>
      <PanelLayout variant="pharmacy" title={ar.pharmacy.panel} links={links} />
    </RequireRole>
  ),
  children: [
    { index: true, element: <Suspense fallback={<Skeleton style={{ height: 120 }} />}><PharmacyHome /></Suspense> },
    soon('inventory', 'المخزون'),
    soon('orders', 'الطلبات'),
    soon('profile', 'بيانات الصيدلية'),
  ],
};
