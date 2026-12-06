import { createBrowserRouter } from 'react-router-dom';
import { customerRoutes } from '../features/customer/customer.routes';
import { adminRoutes } from '../features/admin-panel/admin.routes';
import { pharmacyRoutes } from '../features/pharmacy-panel/pharmacy.routes';

/** الراوتر الرئيسي: كل قسم يعرّف مساراته في ملفه الخاص. */
// BASE_URL يكون '/' محليًا و'/DAWAA/' على GitHub Pages.
const basename = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/';

export const router = createBrowserRouter([customerRoutes, adminRoutes, pharmacyRoutes], { basename });
