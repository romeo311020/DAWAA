# هيكل قاعدة البيانات (Firestore) والصلاحيات

Firestore قاعدة مستندات بلا أعمدة SQL: البيانات منظّمة في collections ثم documents وfields. هذا الملف يحدد أسماء المجموعات والحقول المتوقعة؛ نشر القواعد والفهارس لا ينشئ سجلات محتوى تلقائيًا.

الأدوار (Custom Claims في التوكن، تُضبط من الخادم فقط):
`role = customer | pharmacy | admin` و`pharmacyId` لصاحب الصيدلية المعتمدة.

**رموز الصلاحيات:** العميل العميل · الصيدلية الصيدلية المعتمدة · الأدمن الأدمن · الدوال الدوال (Admin SDK) فقط

| Collection | قراءة | كتابة |
|---|---|---|
| `users` | صاحبها، الأدمن | الدوال إنشاء/دور/حالة. المستخدم يعدّل: displayName, phone, addresses, themePref |
| `pharmacies` | المعتمدة للجميع (مسجّلين)، وصاحبها، الأدمن | الدوال إنشاء/حالة. الصيدلية تعدّل بياناتها العامة فقط |
| `pharmacy_private` | المالك، الأدمن | الدوال فقط |
| `categories` | النشطة، الأدمن الكل | الأدمن |
| `medicines` | النشطة، الأدمن الكل | الأدمن |
| `pharmacy_inventory` | ما `pharmacyActive == true`، الصيدلية مخزونها، الأدمن | الصيدلية مخزونها فقط (صيدلية معتمدة)، الأدمن حذف |
| `carts` | صاحبها | صاحبها |
| `orders` | العميل صاحب الطلب، الصيدلية صيدلية الطلب، الأدمن | الدوال فقط (المرحلة 7) |
| `notifications` | صاحبها | الدوال إنشاء. صاحبها يغيّر `isRead` فقط |
| `audit_logs` | الأدمن | الدوال فقط |
| `settings` | الجميع | الأدمن |

## الحقول

**users/{uid}**: displayName, email(nullable لمستخدم الهاتف), phone(E.164 موثّق من Firebase), role, status(`active|suspended`), addresses[], themePref(`light|dark|null`), createdAt

**pharmacies/{id}** (عامة): name, phone, status(`pending|approved|rejected|suspended`), address{governorate, city, street, geo{lat,lng}}, workingHours, description, imageUrl, createdAt, updatedAt

**pharmacy_private/{id}** (نفس معرّف الصيدلية): ownerUid, licenseNumber, licenseImagePath, status, rejectionReason, reviewedBy, reviewedAt, createdAt
> فُصلت عن `pharmacies` حتى لا يرى العملاء رقم الترخيص وهوية المالك.

**categories/{id}**: name, slug, description, iconUrl, order, isActive

**medicines/{id}**: name, nameEn, nameLower, searchKeywords[], activeIngredient, manufacturer, categoryId, dosageForm, strength, description (تعريفي فقط)، imageUrl, barcode, requiresPrescription, isActive, createdAt

**pharmacy_inventory/{pharmacyId}_{medicineId}**: pharmacyId, medicineId, price(0..100000), quantity(int), availability(`in_stock|low|out_of_stock`), pharmacyActive, updatedAt
- `pharmacyActive` تحدّثه الدوال عند إيقاف/تفعيل الصيدلية. الصيدلية لا تغيّره.

**carts/{uid}**: items[{medicineId, pharmacyId, qty, priceSnapshot}] (≤ 50)، updatedAt
> `priceSnapshot` للعرض فقط. السعر والمخزون يُعاد التحقق منهما على الخادم عند إنشاء الطلب.

**orders/{id}** (المرحلة 7): customerUid, pharmacyId, items[], total, status, hasPrescriptionItems, prescriptionImagePath, customerNote, createdAt, updatedAt

**notifications/{id}**: toUid, type, title, body, refId, isRead, createdAt

**audit_logs/{id}**: actorUid, action, targetType, targetId, before, after, createdAt

**settings/site**: محتوى المنصة (بانرات وصفحات تعريفية).

## العلاقات
```
users 1─1 pharmacy_private.ownerUid ─ pharmacies (نفس المعرّف)
pharmacies 1─N pharmacy_inventory N─1 medicines N─1 categories
users 1─1 carts · users 1─N orders N─1 pharmacies · users 1─N notifications
```

## قيود على الاستعلامات (مهم لمطوّر الواجهة)
قواعد القراءة تعتمد على حقول الوثيقة، لذلك يجب أن يتضمن الاستعلام نفس الشرط وإلا يُرفض بالكامل:
- `medicines` و`categories` ← `where('isActive','==',true)`
- `pharmacies` (للعميل) ← `where('status','==','approved')`
- `pharmacy_inventory` (للعميل) ← `where('pharmacyActive','==',true)`
- طلبات العميل ← `where('customerUid','==',uid)` · طلبات الصيدلية ← `where('pharmacyId','==',claimPharmacyId)` مع `orderBy('createdAt','desc')`
- إشعارات ← `where('toUid','==',uid)`

الفهارس المركّبة معرّفة في `firestore.indexes.json`.

## الدوال (Cloud Functions، المنطقة europe-west1)
| الدالة | من يستدعيها | ما تفعله |
|---|---|---|
| `onUserCreate` | تلقائي | role=customer + إنشاء users/{uid} |
| `submitPharmacyRequest` | عميل | ينشئ pharmacies + pharmacy_private بحالة pending |
| `approvePharmacy` | الأدمن | pending → approved، يمنح role=pharmacy + pharmacyId |
| `rejectPharmacy` | الأدمن | pending → rejected مع سبب إلزامي |
| `setPharmacyStatus` | الأدمن | suspend/reactivate: يسحب/يعيد الصلاحية ويخفي/يُظهر المخزون |
| `setUserStatus` | الأدمن | يوقف/يفعّل حساب Auth (لا يمكن إيقاف مدير ولا النفس) |

كل عملية إدارية تُسجَّل في `audit_logs`. لا توجد دالة لترقية أحد إلى Admin عمدًا (السكربت المحلي فقط).

## ملفات Storage
`pharmacy_licenses/{uid}/…` (مالك+أدمن، ≤5MB صورة/PDF) · `prescriptions/{uid}/{orderId}/…` · `medicine_images/…` (أدمن يكتب) · `pharmacy_images/{pharmacyId}/…` · `search_uploads/{uid}/…` (مؤقتة للبحث بالصورة).
