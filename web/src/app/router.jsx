import { createBrowserRouter } from 'react-router-dom';
import { customerRoutes } from '../features/customer/customer.routes';
import { adminRoutes } from '../features/admin-panel/admin.routes';
import { pharmacyRoutes } from '../features/pharmacy-panel/pharmacy.routes';

/** الراوتر الرئيسي: كل قسم يعرّف مساراته في ملفه الخاص. */
export const router = createBrowserRouter([customerRoutes, adminRoutes, pharmacyRoutes]);
