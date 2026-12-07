import { lazy, Suspense } from 'react';
import { ar } from '../../core/i18n/ar';
import { ROLES } from '../../core/auth/authStore';
import { RequireRole } from '../../core/guards/RequireRole';
import { PanelLayout } from '../../layouts/PanelLayout';
import { ComingSoon } from '../../shared/components/ComingSoon';
import { Skeleton } from '../../shared/components/Skeleton';

const AdminHome = lazy(() => import('./AdminHome'));
const PharmaciesPage = lazy(() => import('./pages/PharmaciesPage'));

const links = [
  { to: '/admin', label: 'الرئيسية', icon: 'dashboard', end: true },
  { to: '/admin/users', label: 'المستخدمون', icon: 'users' },
  { to: '/admin/pharmacies', label: 'الصيدليات', icon: 'pharmacy' },
  { to: '/admin/medicines', label: 'الأدوية', icon: 'pill' },
  { to: '/admin/categories', label: 'التصنيفات', icon: 'grid' },
  { to: '/admin/inventory', label: 'مراقبة المخزون', icon: 'box' },
  { to: '/admin/content', label: 'المحتوى', icon: 'edit' },
  { to: '/admin/reports', label: 'التقارير', icon: 'chart' },
  { to: '/admin/audit', label: 'سجل العمليات', icon: 'file' },
];

const lazyPage = (path, el) => ({ path, element: <Suspense fallback={<Skeleton style={{ height: 120 }} />}>{el}</Suspense> });
const soon = (path, title) => ({ path, element: <ComingSoon title={title} phase="المرحلة 6" /> });

/** مسارات لوحة الإدارة: محمية بدور admin فقط. */
export const adminRoutes = {
  path: '/admin',
  element: (
    <RequireRole allow={[ROLES.ADMIN]}>
      <PanelLayout variant="admin" title={ar.admin.panel} links={links} />
    </RequireRole>
  ),
  children: [
    { index: true, element: <Suspense fallback={<Skeleton style={{ height: 120 }} />}><AdminHome /></Suspense> },
    soon('users', 'المستخدمون'),
    lazyPage('pharmacies', <PharmaciesPage />),
    soon('medicines', 'الأدوية'),
    soon('categories', 'التصنيفات'),
    soon('inventory', 'مراقبة المخزون'),
    soon('content', 'المحتوى'),
    soon('reports', 'التقارير'),
    soon('audit', 'سجل العمليات'),
  ],
};
