import { useState } from 'react';
import { Icon } from '../../shared/icons/Icon';
import { authErrorMessage } from './authErrors';
import { loginWithProvider } from './authService';
import './SocialAuthButtons.css';

/** أزرار تسجيل الدخول أو إنشاء الحساب عبر Google وFacebook. */
export function SocialAuthButtons({ disabled = false }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function onProviderClick(provider) {
    setBusy(true);
    setError('');
    try {
      await loginWithProvider(provider);
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-social">
      <div className="auth-social__divider"><span>أو تابع باستخدام</span></div>
      <div className="auth-social__buttons">
        <button type="button" className="auth-social__button" disabled={disabled || busy}
          onClick={() => onProviderClick('google')}>
          <Icon name="google" size={20} />
          <span>Google</span>
        </button>
        <button type="button" className="auth-social__button" disabled={disabled || busy}
          onClick={() => onProviderClick('facebook')}>
          <Icon name="facebook" size={20} />
          <span>Facebook</span>
        </button>
      </div>
      {error && <div className="auth__alert" role="alert">{error}</div>}
    </div>
  );
}