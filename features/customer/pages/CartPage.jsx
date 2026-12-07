import { Link } from 'react-router-dom';
import { useCartStore } from '../../../core/cart/cartStore';
import { Button } from '../../../shared/components/Button';
import { CenterState } from '../../../shared/components/CenterState';
import { Notice } from '../../../shared/components/Notice';
import { Icon } from '../../../shared/icons/Icon';
import './CartPage.css';

/** السلة: تعديل الكميات والحذف وإجمالي السعر. إرسال الطلب يُفعَّل مع المرحلة 7. */
export default function CartPage() {
  const { items, setQty, remove, clear } = useCartStore();
  const total = items.reduce((n, i) => n + i.qty * i.price, 0);

  if (!items.length) {
    return (
      <CenterState title="السلة فارغة" icon="cart">
        <p className="muted">أضف أدوية من الصفحة الرئيسية لتظهر هنا.</p>
        <Link to="/" className="btn btn--primary">تصفّح الأدوية</Link>
      </CenterState>
    );
  }

  return (
    <div className="cart">
      <div className="section-title" style={{ marginBlockStart: 0 }}>
        <h2>سلة الطلب</h2>
        <Button variant="ghost" className="btn--sm" onClick={clear}><Icon name="trash" size={16} /> تفريغ</Button>
      </div>

      <ul className="cart__list">
        {items.map((i) => (
          <li key={i.key} className="cart__item">
            <div className="cart__info">
              <strong>{i.name}</strong>
              <span className="muted"><Icon name="pharmacy" size={14} /> {i.pharmacyName}</span>
            </div>
            <div className="qty" aria-label="الكمية">
              <button onClick={() => setQty(i.key, i.qty - 1)} aria-label="إنقاص"><Icon name="minus" size={16} /></button>
              <span className="num">{i.qty.toLocaleString('ar-EG')}</span>
              <button onClick={() => setQty(i.key, i.qty + 1)} aria-label="زيادة"><Icon name="plus" size={16} /></button>
            </div>
            <strong className="cart__line num">{(i.qty * i.price).toLocaleString('ar-EG')} ج.م</strong>
            <button className="cart__rm" onClick={() => remove(i.key)} aria-label="حذف"><Icon name="trash" size={18} /></button>
          </li>
        ))}
      </ul>

      <div className="cart__sum">
        <span>الإجمالي</span>
        <strong className="num">{total.toLocaleString('ar-EG')} ج.م</strong>
      </div>
      <Button variant="accent" block disabled><Icon name="truck" size={18} /> إرسال الطلب (قريبًا)</Button>
      <Notice tone="info" style={{ marginBlockStart: 12 }}>إرسال الطلبات للصيدليات يُفعَّل في المرحلة 7.</Notice>
    </div>
  );
}
