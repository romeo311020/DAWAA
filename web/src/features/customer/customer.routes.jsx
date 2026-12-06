import { ar } from '../../core/i18n/ar';
import { isFirebaseConfigured } from '../../core/firebase';
import { CustomerLayout } from '../../layouts/CustomerLayout';
import { lazy, Suspense } from 'react';
import { ComingSoon } from '../../shared/components/ComingSoon';
import { Skeleton } from '../../shared/components/Skeleton';
import NotConfiguredPage from '../system/NotConfiguredPage';
import ForbiddenPage from '../system/ForbiddenPage';
import NotFoundPage from '../system/NotFoundPage';

const LoginPage = lazy(() => import('../auth/LoginPage'));
const RegisterPage = lazy(() => import('../auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('../auth/ForgotPasswordPage'));
const page = (el) => <Suspense fallback={<Skeleton style={{ height: 160 }} />}>{el}</Suspense>;

/** مسارات واجهة العميل (والصفحات العامة). تُستبدل ComingSoon بصفحات حقيقية في المرحلة 4. */
export const customerRoutes = {
  path: '/',
  element: <CustomerLayout />,
  children: [
    {
      index: true,
      element: isFirebaseConfigured ? <ComingSoon title={ar.nav.medicines} phase="المرحلة 4" /> : <NotConfiguredPage />,
    },
    { path: 'cart', element: <ComingSoon title={ar.nav.cart} phase="المرحلة 4" /> },
    { path: 'categories', element: <ComingSoon title={ar.nav.categories} phase="المرحلة 4" /> },
    { path: 'account', element: <ComingSoon title={ar.nav.account} phase="المرحلة 4" /> },
    { path: 'login', element: page(<LoginPage />) },
    { path: 'register', element: page(<RegisterPage />) },
    { path: 'forgot-password', element: page(<ForgotPasswordPage />) },
    { path: 'forbidden', element: <ForbiddenPage /> },
    { path: '*', element: <NotFoundPage /> },
  ],
};
