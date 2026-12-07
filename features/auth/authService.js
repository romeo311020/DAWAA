import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../../core/firebase';

function requireAuth() {
  if (!auth) throw Object.assign(new Error('Firebase not configured'), { code: 'app/not-configured' });
  return auth;
}

export async function loginWithEmail(email, password) {
  await signInWithEmailAndPassword(requireAuth(), email.trim(), password);
}

/**
 * إنشاء حساب عميل. الدور (customer) ووثيقة users/{uid} تُنشآن من الخادم
 * عبر Cloud Function، ولا يستطيع العميل تحديد دوره بنفسه.
 */
export async function registerWithEmail({ name, email, password }) {
  const cred = await createUserWithEmailAndPassword(requireAuth(), email.trim(), password);
  await updateProfile(cred.user, { displayName: name.trim() });
}

export async function requestPasswordReset(email) {
  await sendPasswordResetEmail(requireAuth(), email.trim());
}
