import { House, Languages, LifeBuoy, Map, Mountain } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { setLanguage, useI18n } from '../i18n';
import { Logo } from './Logo';

function NavLinks() {
  const { t } = useI18n();
  const links = [
    { to: '/', label: t.nav.home, Icon: House },
    { to: '/trails', label: t.nav.trails, Icon: Mountain },
    { to: '/map', label: t.nav.map, Icon: Map },
    { to: '/safety', label: t.nav.safety, Icon: LifeBuoy },
  ];
  return links.map(({ to, label, Icon }) => (
    <NavLink key={to} to={to} end={to === '/'}>
      <Icon aria-hidden size={22} />
      <span>{label}</span>
    </NavLink>
  ));
}

export function Header() {
  const { t, language } = useI18n();
  const other = language === 'ar' ? 'en' : 'ar';
  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="brand" aria-label={`TrailMind, ${t.nav.home}`}>
          <Logo />
        </Link>
        <nav className="top-nav" aria-label={t.nav.label}><NavLinks /></nav>
        <button type="button" className="language" lang={other} onClick={() => setLanguage(other)}>
          <Languages aria-hidden size={18} />
          {t.common.switchLanguage}
        </button>
      </div>
    </header>
  );
}

/** Phone navigation; wide screens use the links in the header instead. */
export function BottomNav() {
  const { t } = useI18n();
  return <nav className="bottom-nav" aria-label={t.nav.label}><NavLinks /></nav>;
}
