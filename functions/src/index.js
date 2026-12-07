// نقطة تجميع كل الدوال. كل دالة في ملفها الخاص ضمن مجلد قسمها.

// auth
exports.onUserCreate = require('./auth/onUserCreate').onUserCreate;

// pharmacies
exports.submitPharmacyRequest = require('./pharmacies/submitPharmacyRequest').submitPharmacyRequest;
exports.approvePharmacy = require('./pharmacies/approvePharmacy').approvePharmacy;
exports.rejectPharmacy = require('./pharmacies/rejectPharmacy').rejectPharmacy;
exports.setPharmacyStatus = require('./pharmacies/setPharmacyStatus').setPharmacyStatus;

// users
exports.setUserStatus = require('./users/setUserStatus').setUserStatus;

// admin: تعيين أول مدير بكود سري (مرة واحدة)
exports.bootstrapAdmin = require('./admin/bootstrapAdmin').bootstrapAdmin;
