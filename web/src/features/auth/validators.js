export const validateName = (v) => (v.trim().length >= 2 ? '' : 'أدخل اسمك (حرفان على الأقل).');

export function normalizeEgyptianPhone(value) {
	const digits = value.replace(/\D/g, '');
	if (/^01[0125]\d{8}$/.test(digits)) return `+20${digits.slice(1)}`;
	if (/^201[0125]\d{8}$/.test(digits)) return `+${digits}`;
	return '';
}

export const validatePhone = (value) => (
	normalizeEgyptianPhone(value) ? '' : 'أدخل رقم هاتف مصري صحيحًا مثل 01012345678.'
);

export const validateVerificationCode = (value) => (
	/^\d{6}$/.test(value.trim()) ? '' : 'أدخل رمز التحقق المكوّن من 6 أرقام.'
);
