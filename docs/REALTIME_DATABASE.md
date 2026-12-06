# قواعد Realtime Database

الملف: `database.rules.json` (مرتبط في `firebase.json`). نفس مبدأ Firestore: الرفض افتراضيًا، والدور من Custom Claims، وأي عملية حساسة عبر Cloud Functions (Admin SDK يتجاوز القواعد).

## الفرق المهم عن Firestore
قواعد RTDB لا تفلتر النتائج: من يملك `.read` على عقدة يقرأ كل ما تحتها. لذلك قُسّمت البيانات بحيث لا يظهر المخفي:

| العقدة | قراءة | كتابة |
|---|---|---|
| `users/{uid}` | صاحبها، الأدمن | صاحبها: displayName, phone, addresses, themePref فقط |
| `pharmacies/{pid}` | المسجّلون (الدوال تضع هنا المعتمدة فقط) | الصيدلية المعتمدة: حقولها العامة. `status` للدوال فقط |
| `pharmacy_private/{pid}` | المالك، الأدمن | الدوال فقط |
| `categories`, `medicines` | المسجّلون (النشطة فقط) | الأدمن |
| `categories_inactive`, `medicines_inactive` | الأدمن | الأدمن (انقل العنصر هنا عند التعطيل) |
| `inventory/{pid}/{mid}` | إن كانت الصيدلية معتمدة، أو صاحبها، أو الأدمن | الصيدلية المعتمدة لمخزونها (مع تحقق من السعر والكمية والتوفر)، الأدمن حذف |
| `medicine_offers/{mid}/{pid}` | المسجّلون | الدوال فقط (نسخة للمقارنة السريعة، تحذفها الدالة عند إيقاف الصيدلية) |
| `carts/{uid}` | صاحبها | صاحبها (حتى 50 عنصرًا) |
| `orders/{id}` | العميل، صيدلية الطلب، الأدمن | الدوال فقط |
| `user_orders/{uid}`, `pharmacy_orders/{pid}` | فهارس القوائم للعميل / للصيدلية | الدوال فقط |
| `notifications/{uid}/{id}` | صاحبها | صاحبها `isRead` فقط |
| `audit_logs` | الأدمن | الدوال فقط |
| `settings` | الجميع | الأدمن |

## ملاحظات
- دوال المشروع الحالية (`functions/src`) تكتب في Firestore. للتحول الكامل إلى RTDB تحتاج تعديلها لتكتب في هذه العقد وتصون النسخ المرآة (`pharmacies` المعتمدة، `medicine_offers`، `user_orders`، `pharmacy_orders`).
- حقل `updatedAt` يجب أن يُرسل بـ `ServerValue.TIMESTAMP`.
- النشر: `firebase deploy --only database`، والاختبار محليًا عبر المحاكي (منفذ 9000).
