import { useState } from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import {
  FiHome,
  FiMessageSquare,
  FiUsers,
  FiGlobe,
  FiClock,
  FiBarChart2,
  FiFileText,
  FiInfo,
  FiPhoneCall,
  FiMenu,
  FiX,
  FiShield,
} from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';

export default function Layout({ children }) {
  const { lang, setLang, t } = useLanguage();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const navGroups = [
    {
      label: t.navSectionMain,
      items: [{ to: '/', icon: FiHome, text: t.nav.home, end: true }],
    },
    {
      label: t.navSectionFeedback,
      items: [
        { to: '/feedback', icon: FiMessageSquare, text: t.nav.customerFeedback, end: true },
        { to: '/feedback/internal', icon: FiUsers, text: t.nav.internalFeedback },
        { to: '/feedback/external', icon: FiGlobe, text: t.nav.externalFeedback },
      ],
    },
    {
      label: t.navSectionAnalytics,
      items: [
        { to: '/history', icon: FiClock, text: t.nav.history },
        { to: '/dashboard', icon: FiBarChart2, text: t.nav.dashboard },
        { to: '/reports', icon: FiFileText, text: t.nav.reports },
      ],
    },
    {
      label: t.navSectionOrg,
      items: [
        { to: '/about', icon: FiInfo, text: t.nav.about },
        { to: '/contact', icon: FiPhoneCall, text: t.nav.contact },
      ],
    },
  ];

  const pageTitleMap = {
    '/': t.nav.home,
    '/feedback': t.nav.customerFeedback,
    '/feedback/internal': t.nav.internalFeedback,
    '/feedback/external': t.nav.externalFeedback,
    '/history': t.nav.history,
    '/dashboard': t.nav.dashboard,
    '/reports': t.nav.reports,
    '/about': t.nav.about,
    '/contact': t.nav.contact,
  };

  const activeTitle = pageTitleMap[location.pathname] || t.systemTitle;

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="app-shell">
      {sidebarOpen && <div className="sidebar-backdrop d-lg-none" onClick={closeSidebar} />}

      {/* Sidebar Navigation */}
      <aside className={`app-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="d-flex align-items-center justify-content-between pe-2">
          <Link to="/" className="sidebar-brand flex-grow-1" onClick={closeSidebar}>
            <img src="/cpstl-logo.svg" alt="CPSTL Logo" />
            <div>
              <div className="sidebar-brand-title">{t.brandShort}</div>
              <div className="sidebar-brand-sub">{t.brandSub}</div>
            </div>
          </Link>
          <button
            type="button"
            className="btn btn-link text-white d-lg-none p-2"
            onClick={closeSidebar}
            aria-label="Close navigation"
          >
            <FiX size={20} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main Navigation">
          {navGroups.map((group) => (
            <div key={group.label} className="mb-2">
              <div className="sidebar-section-label">{group.label}</div>
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                    onClick={closeSidebar}
                  >
                    <Icon className="sidebar-link-icon" />
                    <span>{item.text}</span>
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="d-flex align-items-center gap-2 mb-1 text-white fw-semibold">
            <FiShield size={14} color="#f2c14e" />
            <span>{t.brandShort} • {t.brandSub}</span>
          </div>
          <div style={{ lineHeight: 1.35 }}>{t.common.kolonnawa}</div>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="app-main">
        <header className="app-topbar">
          <div className="d-flex align-items-center gap-3 min-w-0">
            <button
              type="button"
              className="btn btn-light border d-lg-none p-2"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <FiMenu size={20} />
            </button>
            <div className="topbar-title-group">
              <div className="topbar-breadcrumb">
                {t.orgFullName} • {t.brandSub}
              </div>
              <h1 className="topbar-title">{activeTitle}</h1>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2 gap-sm-3 flex-shrink-0">
            <Link
              to="/feedback"
              className="btn btn-cpstl-crimson btn-sm d-none d-md-inline-flex align-items-center gap-2"
            >
              <FiMessageSquare size={14} />
              <span>{t.nav.customerFeedback}</span>
            </Link>

            <div className="lang-toggle" role="group" aria-label="Language Selector">
              <button
                type="button"
                className={lang === 'en' ? 'active' : ''}
                onClick={() => setLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={lang === 'si' ? 'active' : ''}
                onClick={() => setLang('si')}
              >
                සිං
              </button>
            </div>
          </div>
        </header>
        <div className="cpstl-accent-strip" />

        <main className="app-content">{children}</main>

        <footer className="app-footer">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
            <div>{t.common.copyright}</div>
            <div className="d-flex align-items-center gap-3">
              <Link to="/about" className="text-decoration-none text-secondary fw-semibold">
                {t.nav.about}
              </Link>
              <Link to="/contact" className="text-decoration-none text-secondary fw-semibold">
                {t.nav.contact}
              </Link>
              <Link to="/feedback" className="text-decoration-none text-secondary fw-semibold">
                {t.nav.customerFeedback}
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
