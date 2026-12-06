import './Button.css';

/** زر موحّد. variant: primary | ghost | danger */
export function Button({ variant = 'primary', block = false, icon = false, className = '', ...props }) {
  const cls = ['btn', `btn--${variant}`, block && 'btn--block', icon && 'btn--icon', className]
    .filter(Boolean)
    .join(' ');
  return <button className={cls} {...props} />;
}
