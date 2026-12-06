import { create } from 'zustand';
import { onIdTokenChanged, signOut } from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../firebase';

export const ROLES = { CUSTOMER: 'customer', PHARMACY: 'pharmacy', ADMIN: 'admin' };

/**
 * الدور يأتي من Custom Claims داخل توكن Firebase (يُضبط من الخادم فقط).
 * أي تحقق هنا هو لتجربة المستخدم فقط؛ الحماية الفعلية في Security Rules و Cloud Functions.
 */
export const useAuthStore = create((set) => ({
  user: null,
  role: null,
  pharmacyId: null,
  loading: true,
  logout: async () => {
    if (auth) await signOut(auth);
  },
}));

let started = false;

export function startAuthListener() {
  if (started) return;
  started = true;

  if (!isFirebaseConfigured || !auth) {
    useAuthStore.setState({ loading: false });
    return;
  }

  onIdTokenChanged(auth, async (user) => {
    if (!user) {
      useAuthStore.setState({ user: null, role: null, pharmacyId: null, loading: false });
      return;
    }
    const { claims } = await user.getIdTokenResult();
    useAuthStore.setState({
      user,
      role: claims.role || ROLES.CUSTOMER,
      pharmacyId: claims.pharmacyId || null,
      loading: false,
    });
  });
}
