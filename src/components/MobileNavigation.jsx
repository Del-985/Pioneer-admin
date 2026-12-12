import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const icons = {
  '/dashboard': <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  '/schedule': <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4m8-4v4"/></>,
  '/employees': <><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></>,
  '/payroll/hours': <><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M7 12h.01M17 12h.01"/></>,
  '/companies': <><rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h6m-6 4h6m-6 4h6m-3 6v-3"/></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
};

function Icon({ name }) {
  return <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{icons[name] || icons.menu}</svg>;
}

export function MobileNavigation({ platformItems, companyItems, workspaceName, userLabel, logout }) {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const items = [...platformItems, ...companyItems];
  const preferred = ['/dashboard', '/schedule', '/employees', '/payroll/hours'];
  const primary = preferred.map(path => items.find(item => item.to === path)).filter(Boolean);
  if (primary.length === 1) {
    const companyLink = items.find(item => item.to === '/companies');
    if (companyLink) primary.push(companyLink);
  }
  const active = item => item.to === '/payroll/hours'
    ? pathname.startsWith('/payroll') : pathname === item.to;
  const close = () => dialog.current?.close();
  useEffect(() => { dialog.current?.close(); }, [pathname]);
  useEffect(() => {
    const query = window.matchMedia('(max-width: 820px)');
    const onChange = () => { if (!query.matches) dialog.current?.close(); };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);
  function show() {
    if (dialog.current && !dialog.current.open) {
      dialog.current.showModal();
      setOpen(true);
    }
  }
  const renderLink = item => <NavLink key={item.to} to={item.to} onClick={close}
    className={active(item) ? 'mobile-menu-link active' : 'mobile-menu-link'}>
    {item.label}
  </NavLink>;

  return <>
    <nav className="mobile-tabbar" aria-label="Mobile shortcuts">
      {primary.map(item => <NavLink key={item.to} to={item.to}
        className={active(item) ? 'mobile-tab active' : 'mobile-tab'}>
        <Icon name={item.to} /><span>{item.label}</span>
      </NavLink>)}
      <button className={'mobile-tab' + (open || !primary.some(active) ? ' active' : '')} type="button"
        aria-haspopup="dialog" aria-expanded={open} aria-controls="mobile-admin-menu" onClick={show}>
        <Icon name="menu" /><span>Menu</span>
      </button>
    </nav>
    <dialog id="mobile-admin-menu" className="mobile-admin-menu" ref={dialog}
      aria-labelledby="mobile-menu-title" onClose={() => setOpen(false)}>
      <div className="mobile-menu-header">
        <div><strong id="mobile-menu-title">Pioneer Admin</strong><small>{workspaceName}</small></div>
        <button type="button" className="mobile-menu-close" onClick={close} aria-label="Close menu">×</button>
      </div>
      <div className="mobile-menu-body">
        <p className="mobile-menu-label">Platform</p>
        <nav aria-label="Mobile platform navigation">{platformItems.map(renderLink)}</nav>
        {companyItems.length > 0 && <>
          <p className="mobile-menu-label">Business tools</p>
          <nav aria-label="Mobile business navigation">{companyItems.map(renderLink)}</nav>
        </>}
        <p className="mobile-menu-label">Signed in as {userLabel}</p>
        <button type="button" className="mobile-menu-link mobile-signout" onClick={() => { close(); void logout(); }}>Sign out</button>
      </div>
    </dialog>
  </>;
}
