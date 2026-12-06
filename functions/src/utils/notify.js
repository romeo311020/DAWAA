// إنشاء إشعار لمستخدم (كتابة من الخادم فقط).
const { db, FieldValue } = require('./admin');

async function notify({ toUid, type, title, body, refId = null }) {
  await db().collection('notifications').add({
    toUid, type, title, body, refId, isRead: false, createdAt: FieldValue.serverTimestamp(),
  });
}

module.exports = { notify };
