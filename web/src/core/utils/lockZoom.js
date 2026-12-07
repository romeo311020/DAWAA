/**
 * منع التكبير والتصغير بالكامل (قرص بإصبعين، نقر مزدوج، Ctrl+عجلة، Ctrl +/-/0).
 * يكمله: viewport meta (user-scalable=no) و touch-action في base.css وحجم خط 16px للحقول.
 * ملاحظة: Safari على iOS يتجاهل user-scalable=no فنعتمد على أحداث gesture أدناه.
 */
export function lockZoom() {
  const stop = (e) => e.preventDefault();
  const opts = { passive: false };

  // iOS Safari: أحداث القرص
  ['gesturestart', 'gesturechange', 'gestureend'].forEach((n) => document.addEventListener(n, stop, opts));

  // لمس بإصبعين فأكثر
  document.addEventListener('touchmove', (e) => { if (e.touches.length > 1) e.preventDefault(); }, opts);

  // النقر المزدوج للتكبير
  let last = 0;
  document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - last < 300 && e.target.closest && !e.target.closest('input, textarea, select')) e.preventDefault();
    last = now;
  }, opts);

  // Ctrl/Cmd + عجلة الفأرة (ولوحات اللمس)
  window.addEventListener('wheel', (e) => { if (e.ctrlKey || e.metaKey) e.preventDefault(); }, opts);

  // Ctrl/Cmd مع + - = 0
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && ['+', '-', '=', '_', '0'].includes(e.key)) e.preventDefault();
  });
}
