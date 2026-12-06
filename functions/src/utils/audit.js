// تسجيل العمليات الإدارية المهمة في audit_logs (كتابة من الخادم فقط).
const { db, FieldValue } = require('./admin');

/**
 * @param {object} entry { actorUid, action, targetType, targetId, before?, after? }
 */
async function writeAudit(entry) {
  await db().collection('audit_logs').add({
    actorUid: entry.actorUid,
    action: entry.action,
    targetType: entry.targetType,
    targetId: entry.targetId,
    before: entry.before ?? null,
    after: entry.after ?? null,
    createdAt: FieldValue.serverTimestamp(),
  });
}

module.exports = { writeAudit };
