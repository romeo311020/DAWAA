const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateEmail = (v) => (EMAIL_RE.test(v.trim()) ? '' : 'أدخل بريدًا إلكترونيًا صحيحًا.');
export const validatePassword = (v) => (v.length >= 8 ? '' : 'كلمة المرور 8 أحرف على الأقل.');
export const validateName = (v) => (v.trim().length >= 2 ? '' : 'أدخل اسمك (حرفان على الأقل).');
