import { useTranslation } from 'react-i18next';
import './Navbar.css';

function Navbar() {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  return (
    <nav className="navbar" role="navigation" aria-label={t('mainNavigation')}>
      <div className="navbar-content">
        <h1 className="navbar-title" aria-live="polite">
          {t('title')}
        </h1>
        <button
          onClick={toggleLanguage}
          className="language-toggle"
          aria-label={t('toggleLanguageAriaLabel')}
        >
          🌐 {t('buttonChangeLanguage')}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;