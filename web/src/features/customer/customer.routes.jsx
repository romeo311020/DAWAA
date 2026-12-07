import { CustomerLayout } from '../../layouts/CustomerLayout';
import { lazy, Suspense } from 'react';
import { Skeleton } from '../../shared/components/Skeleton';
import ForbiddenPage from '../system/ForbiddenPage';
import NotFoundPage from '../system/NotFoundPage';

const HomePage = lazy(() => import('./pages/HomePage'));
const MedicinePage = lazy(() => import('./pages/MedicinePage'));
const NearbyPage = lazy(() => import('./pages/NearbyPage'));
const JoinPharmacyPage = lazy(() => import('./pages/JoinPharmacyPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const CategoriesPage = lazy(() => import('./pages/CategoriesPage'));
const AccountPage = lazy(() => import('./pages/AccountPage'));
const DevelopersPage = lazy(() => import('./pages/DevelopersPage'));
const LoginPage = lazy(() => import('../auth/LoginPage'));
const RegisterPage = lazy(() => import('../auth/RegisterPage'));
const page = (el) => <Suspense fallback={<Skeleton style={{ height: 160 }} />}>{el}</Suspense>;

/** مسارات واجهة العميل (والصفحات العامة). بيانات السوق تُقرأ من Firestore. */
export const customerRoutes = {
  path: '/',
  element: <CustomerLayout />,
  children: [
    { index: true, element: page(<HomePage />) },
    { path: 'medicine/:id', element: page(<MedicinePage />) },
    { path: 'nearby', element: page(<NearbyPage />) },
    { path: 'join-pharmacy', element: page(<JoinPharmacyPage />) },
    { path: 'cart', element: page(<CartPage />) },
    { path: 'categories', element: page(<CategoriesPage />) },
    { path: 'account', element: page(<AccountPage />) },
    { path: 'developers', element: page(<DevelopersPage />) },
    { path: 'login', element: page(<LoginPage />) },
    { path: 'register', element: page(<RegisterPage />) },
    { path: 'forbidden', element: <ForbiddenPage /> },
    { path: '*', element: <NotFoundPage /> },
  ],
};
