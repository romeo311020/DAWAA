import { lazy, Suspense } from 'react';
import { ar } from '../../core/i18n/ar';
import { ROLES } from '../../core/auth/authStore';
import { RequireRole } from '../../core/guards/RequireRole';
import { PanelLayout } from '../../layouts/PanelLayout';
import { ComingSoon } from '../../shared/components/ComingSoon';
import { Skeleton } from '../../shared/components/Skeleton';

const PharmacyHome = lazy(() => import('./PharmacyHome'));
const InventoryPage = lazy(() => import('./pages/InventoryPage'));
const OrdersPage = lazy(() => import('./pages/OrdersPage'));

const links = [
  { to: '/pharmacy', label: 'الرئيسية', icon: 'dashboard', end: true },
  { to: '/pharmacy/inventory', label: 'المخزون', icon: 'box' },
  { to: '/pharmacy/orders', label: 'الطلبات', icon: 'file' },
  { to: '/pharmacy/profile', label: 'بيانات الصيدلية', icon: 'pharmacy' },
];

const lazyPage = (path, el) => ({ path, element: <Suspense fallback={<Skeleton style={{ height: 120 }} />}>{el}</Suspense> });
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
    lazyPage('inventory', <InventoryPage />),
    lazyPage('orders', <OrdersPage />),
    soon('profile', 'بيانات الصيدلية'),
  ],
};
