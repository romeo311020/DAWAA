import { useThemeStore } from '../../core/theme/themeStore';
import { ar } from '../../core/i18n/ar';
import { Button } from './Button';
import { Icon } from '../icons/Icon';

/** زر التبديل بين الثيم الفاتح والغامق. */
export function ThemeToggle() {
  const { theme, toggle } = useThemeStore();
  const label = theme === 'dark' ? ar.theme.toLight : ar.theme.toDark;
  return (
    <Button variant="ghost" icon onClick={toggle} aria-label={label} title={label}>
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
    </Button>
  );
}
