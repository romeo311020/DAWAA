import { lazy, Suspense } from 'react';
import { ar } from '../../core/i18n/ar';
import { ROLES } from '../../core/auth/authStore';
import { RequireRole } from '../../core/guards/RequireRole';
import { PanelLayout } from '../../layouts/PanelLayout';
import { ComingSoon } from '../../shared/components/ComingSoon';
import { Skeleton } from '../../shared/components/Skeleton';

const AdminHome = lazy(() => import('./AdminHome'));

const links = [
  { to: '/admin', label: 'الرئيسية', icon: '📊', end: true },
  { to: '/admin/users', label: 'المستخدمون', icon: '👥' },
  { to: '/admin/pharmacies', label: 'الصيدليات', icon: '🏥' },
  { to: '/admin/medicines', label: 'الأدوية', icon: '💊' },
  { to: '/admin/categories', label: 'التصنيفات', icon: '🗂️' },
  { to: '/admin/inventory', label: 'مراقبة المخزون', icon: '📦' },
  { to: '/admin/content', label: 'المحتوى', icon: '📝' },
  { to: '/admin/reports', label: 'التقارير', icon: '📈' },
  { to: '/admin/audit', label: 'سجل العمليات', icon: '🧾' },
];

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
    soon('pharmacies', 'الصيدليات'),
    soon('medicines', 'الأدوية'),
    soon('categories', 'التصنيفات'),
    soon('inventory', 'مراقبة المخزون'),
    soon('content', 'المحتوى'),
    soon('reports', 'التقارير'),
    soon('audit', 'سجل العمليات'),
  ],
};
