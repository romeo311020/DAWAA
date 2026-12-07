import {
  getAdditionalUserInfo,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
  updateProfile,
} from 'firebase/auth';
import { doc, onSnapshot, updateDoc } from 'firebase/firestore';
import { auth, db } from '../../core/firebase';
import { normalizeEgyptianPhone } from './validators';

function requireAuth() {
  if (!auth) throw Object.assign(new Error('Firebase not configured'), { code: 'app/not-configured' });
  return auth;
}

export function createPhoneVerifier(container) {
  return new RecaptchaVerifier(requireAuth(), container, { size: 'invisible' });
}

export async function sendPhoneCode(phone, verifier) {
  const normalizedPhone = normalizeEgyptianPhone(phone);
  if (!normalizedPhone) throw Object.assign(new Error('Invalid phone number'), { code: 'auth/invalid-phone-number' });
  return signInWithPhoneNumber(requireAuth(), normalizedPhone, verifier);
}

function syncDisplayName(uid, displayName) {
  if (!db) return Promise.resolve();
  const userRef = doc(db, 'users', uid);

  return new Promise((resolve, reject) => {
    let unsubscribe = () => {};
    let finished = false;
    let updating = false;
    const timer = setTimeout(() => finish(resolve), 10000);
    const finish = (callback, value) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      unsubscribe();
      callback(value);
    };

    unsubscribe = onSnapshot(userRef, async (snapshot) => {
      if (!snapshot.exists() || updating || finished) return;
      updating = true;
      try {
        await updateDoc(userRef, { displayName });
        finish(resolve);
      } catch (error) {
        finish(reject, error);
      }
    }, (error) => finish(reject, error));
  });
}

export async function verifyPhoneCode(confirmation, code, name = '') {
  const credential = await confirmation.confirm(code.trim());
  const isNewUser = getAdditionalUserInfo(credential)?.isNewUser;
  if (name.trim() && isNewUser !== false) {
    await updateProfile(credential.user, { displayName: name.trim() });
    await syncDisplayName(credential.user.uid, name.trim());
  }
  return credential.user;
}

export async function loginWithProvider(providerName) {
  const providers = {
    google: () => new GoogleAuthProvider(),
    facebook: () => {
      const provider = new FacebookAuthProvider();
      provider.addScope('email');
      return provider;
    },
  };
  const createProvider = providers[providerName];
  if (!createProvider) throw new Error('Unsupported sign-in provider');
  await signInWithPopup(requireAuth(), createProvider());
}

