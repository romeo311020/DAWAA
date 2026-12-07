import { Button } from '../../../shared/components/Button';
import { Icon } from '../../../shared/icons/Icon';
import { locationMessage, useLocationStore } from '../../../core/geo/geo';
import './LocationBar.css';

/** شريط تحديد الموقع: زر واحد + حالة. الموقع لا يُرسل لأي خادم. */
export function LocationBar() {
  const { status, request } = useLocationStore();
  const ok = status === 'ok';
  return (
    <div className={`locbar ${ok ? 'locbar--ok' : ''}`}>
      <span className="locbar__icon"><Icon name="pin" size={22} /></span>
      <div className="locbar__text">
        <strong>{ok ? 'تم تحديد موقعك' : 'حدد موقعك لعرض الأقرب إليك'}</strong>
        <span className="muted">
          {status === 'asking' ? 'جارٍ تحديد الموقع…' : locationMessage[status] || 'يُستخدم موقعك لحساب المسافة فقط ولا يُحفظ على الخادم.'}
        </span>
      </div>
      <Button variant={ok ? 'ghost' : 'accent'} className="btn--sm" onClick={request} disabled={status === 'asking'}>
        {ok ? 'تحديث' : 'تحديد موقعي'}
      </Button>
    </div>
  );
}
