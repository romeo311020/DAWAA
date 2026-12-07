import { useEffect, useRef, useState } from 'react';
import { ar } from '../../core/i18n/ar';
import { Button } from '../../shared/components/Button';
import { Field } from '../../shared/components/Field';
import { authErrorMessage } from './authErrors';
import { createPhoneVerifier, sendPhoneCode, verifyPhoneCode } from './authService';
import { normalizeEgyptianPhone, validateName, validatePhone, validateVerificationCode } from './validators';
import './PhoneAuthForm.css';

/** تسجيل الدخول أو إنشاء الحساب برقم الهاتف ورمز SMS. */
export function PhoneAuthForm({ mode }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState('phone');
  const [confirmation, setConfirmation] = useState(null);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);
  const verifierRef = useRef(null);
  const recaptchaRef = useRef(null);
  const isRegister = mode === 'register';

  useEffect(() => () => verifierRef.current?.clear(), []);

  async function requestCode(event) {
    event?.preventDefault();
    const next = {
      phone: validatePhone(phone),
      ...(isRegister ? { name: validateName(name) } : {}),
    };
    setErrors(next);
    setFormError('');
    if (Object.values(next).some(Boolean)) return;

    setBusy(true);
    try {
      if (!verifierRef.current) verifierRef.current = createPhoneVerifier(recaptchaRef.current);
      const result = await sendPhoneCode(phone, verifierRef.current);
      setConfirmation(result);
      setStep('code');
    } catch (error) {
      setFormError(authErrorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  async function verifyCode(event) {
    event.preventDefault();
    const codeError = validateVerificationCode(code);
    setErrors({ code: codeError });
    setFormError('');
    if (codeError || !confirmation) return;

    setBusy(true);
    try {
      await verifyPhoneCode(confirmation, code, isRegister ? name : '');
    } catch (error) {
      setFormError(authErrorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  function changePhone() {
    setConfirmation(null);
    setCode('');
    setErrors({});
    setFormError('');
    setStep('phone');
  }

  return (
    <div className="phone-auth">
      <form className="auth__form" onSubmit={step === 'phone' ? requestCode : verifyCode} noValidate>
        {isRegister && step === 'phone' && (
          <Field label={ar.auth.name} autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} error={errors.name} />
        )}
        {step === 'phone' ? (
          <Field label={ar.auth.phone} type="tel" inputMode="tel" autoComplete="tel" dir="ltr"
            placeholder="01012345678" value={phone} onChange={(event) => setPhone(event.target.value)} error={errors.phone} />
        ) : (
          <>
            <p className="phone-auth__sent" dir="ltr">{normalizeEgyptianPhone(phone).replace('+20', '+20 ')}</p>
            <Field label={ar.auth.verificationCode} type="text" inputMode="numeric" autoComplete="one-time-code" dir="ltr"
              maxLength={6} value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))} error={errors.code} />
          </>
        )}
        {formError && <div className="auth__alert" role="alert">{formError}</div>}
        <Button type="submit" block disabled={busy}>
          {busy ? 'جارٍ التحقق…' : step === 'phone' ? ar.auth.sendCode : ar.auth.verifyCode}
        </Button>
        {step === 'code' && (
          <div className="phone-auth__actions">
            <button type="button" className="phone-auth__text-button" onClick={requestCode} disabled={busy}>{ar.auth.resendCode}</button>
            <button type="button" className="phone-auth__text-button" onClick={changePhone} disabled={busy}>{ar.auth.changePhone}</button>
          </div>
        )}
        <p className="phone-auth__hint">{step === 'phone' ? ar.auth.phoneHint : 'أدخل الرمز المكوّن من 6 أرقام الذي وصلك برسالة SMS.'}</p>
      </form>
      <div ref={recaptchaRef} className="phone-auth__recaptcha" />
    </div>
  );
}