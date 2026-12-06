import { useId } from 'react';
import './Field.css';

/** حقل إدخال مع عنوان ورسالة خطأ. */
export function Field({ label, error, ...inputProps }) {
  const id = useId();
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>{label}</label>
      <input id={id} className="field__input" aria-invalid={Boolean(error)} {...inputProps} />
      {error && <span className="field__error" role="alert">{error}</span>}
    </div>
  );
}
