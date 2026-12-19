import { CAR_WASH_AR_PATH, CAR_WASH_AR_TITLE, CAR_WASH_PATH, CAR_WASH_SLUG, CAR_WASH_TITLE } from '../data/carWashService';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { detailedServices } from '../data/servicesData';
import { specializedServicePath, specializedServiceCatalog } from '../data/specializedServiceCatalog';
import { localAreaPhrase, localAreas } from '../data/localServiceAreas';
import { localServiceProfiles } from '../data/localServiceProfiles';
import { documentLocale, isArabicPath, languageSwitchPath, sectionLocales } from '../data/pageLocales';
import { publicPages } from '../routes';
import { toAbsoluteUrl } from '../seo/site';
import { contactLinks, QUOTE_PHONE, quoteMessage, trackConversion } from '../utils/contactLinks';
import logo from '../assets/logo.webp';
import logoSmall from '../assets/logo-sm.webp';
import ChatAssistant from './ChatAssistant';
import QuoteModal from './QuoteModal';

function SiteShell() {
  const { content } = useSiteData();
  const location = useLocation();
  const path = location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
  const [, section, serviceSlug, areaSlug, extraSegment] = path.split('/');
  const specializedService = section === 'services' && !areaSlug
    ? specializedServiceCatalog.find(({ slug }) => slug === serviceSlug)
    : undefined;
  const isLocalServicePage = section === 'services' && areaSlug && !extraSegment
    && Object.hasOwn(localServiceProfiles, serviceSlug) && localAreas.some(({ slug }) => slug === areaSlug);
  const isCarWash = section === 'services' && serviceSlug === CAR_WASH_SLUG && !extraSegment;
  const isPublicPage = publicPages.some((page) => page.path === path)
    || section === 'blog'
    || detailedServices.some((service) => `/services/${service.slug}` === path)
    || Boolean(specializedService)
    || (section === 'zones' && !areaSlug && localAreas.some(({ slug }) => slug === serviceSlug))
    || isLocalServicePage || isCarWash;
  const shareUrl = isPublicPage ? encodeURIComponent(toAbsoluteUrl(path)) : '';
  const headerRef = useRef(null);
  const [openMenuPath, setOpenMenuPath] = useState(null);
  const menuOpen = openMenuPath === location.pathname;
  const [showQuickBook, setShowQuickBook] = useState(false);
  const [quickBookData, setQuickBookData] = useState(null);
  const phones = Array.isArray(content.phones) && content.phones.length ? content.phones : [content.phone];
  const phoneRaw = content.phone || '';
  const whatsappDigits = phoneRaw.replace(/\D/g, '');
  const activeArea = localAreas.find(({ slug }) => slug === (section === 'zones' ? serviceSlug : (isLocalServicePage || isCarWash) ? areaSlug : null));
  const serviceLabel = isCarWash ? CAR_WASH_TITLE : section === 'services' ? specializedService?.title ?? localServiceProfiles[serviceSlug]?.label
    : path === '/services-entreprises' ? 'Nettoyage pour entreprises'
      : section === 'ar' && serviceSlug === 'services' ? localServiceProfiles[areaSlug]?.label : undefined;
  const mobileContact = contactLinks(QUOTE_PHONE);
  const contextualMessage = quoteMessage(activeArea ? localAreaPhrase(activeArea) : undefined, serviceLabel);
  const hasInlineQuote = path === '/devis-gratuit';

  const isArabic = isArabicPath(path);
  const switchPath = languageSwitchPath(path);

  useLayoutEffect(() => {
    Object.assign(document.documentElement, documentLocale(path));
  }, [path]);
  const navItems = isArabic
    ? [
        { to: '/ar', label: 'الرئيسية' },
        { to: sectionLocales.services['ar-MA'], label: 'الخدمات' },
        { to: '/ar/services/femme-de-menage', label: 'عاملة نظافة' },
        { to: '/ar/services/grand-menage', label: 'تنظيف عميق' },
        { to: '/ar/services/nettoyage-de-vitres', label: 'تنظيف الزجاج' },
        { to: '/ar/services/nettoyage-de-bureaux', label: 'تنظيف المكاتب' },
        { to: sectionLocales.blog['ar-MA'], label: 'الأدلة' },
        { to: switchPath, label: 'Français' }
      ]
    : [
        { to: '/', label: 'Accueil' },
        { to: '/services', label: 'Services' },
        { to: '/services-entreprises', label: 'Services aux Entreprises' },
        { to: '/zones', label: 'Zones' },
        { to: '/blog', label: 'Guides' },
        { to: '/gallery', label: 'Galerie' }
      ];
  const arabicServiceLinks = [
    { to: '/ar/services/femme-de-menage', label: 'عاملة نظافة منزلية' },
    { to: '/ar/services/grand-menage', label: 'تنظيف عميق للمنازل' },
    { to: '/ar/services/nettoyage-de-bureaux', label: 'تنظيف المكاتب والشركات' },
    { to: '/ar/services/nettoyage-de-vitres', label: 'تنظيف الزجاج والواجهات' },
    { to: '/ar/services/nettoyage-fin-de-chantier', label: 'التنظيف بعد البناء والأشغال' },
    { to: '/ar/services/canapes-tapis-moquettes', label: 'تنظيف الكنب والزرابي والموكيت' },
    { to: '/ar/services/traitement-cristallisation-des-sols', label: 'جلي الرخام ومعالجة الأرضيات' },
    { to: '/ar/services/nettoyage-panneaux-solaires', label: 'تنظيف الألواح الشمسية' },
    { to: '/services-entreprises', label: 'خدمات الشركات والمصانع (FR)' }
  ];
  const quickLinks = isArabic
    ? [
        { to: '/ar', label: 'الرئيسية بالعربية' },
        { to: '/', label: 'النسخة الفرنسية (Français)' },
        { to: '/devis-gratuit', label: 'نموذج طلب عرض سعر مجاني' },
        { to: sectionLocales.contact['ar-MA'], label: 'التواصل وطلب عرض سعر' },
        { to: '/zones', label: 'مناطق التدخل بالدار البيضاء' },
        { to: '/services', label: 'جميع الخدمات (FR)' },
        { to: '/plan-du-site', label: 'خريطة الموقع' }
      ]
    : [
        { to: '/', label: 'Accueil EMAS' },
        { to: '/ar', label: 'النسخة العربية (العربية)' },
        { to: '/blog', label: 'Guides et comparatifs tarifs' },
        { to: '/services', label: 'Catalogue des prestations' },
        { to: '/zones', label: 'Quartiers et communes' },
        { to: '/services-entreprises', label: 'Nettoyage pour entreprises' },
        { to: '/fleet', label: 'Équipes et zones d’intervention' },
        { to: '/gallery', label: 'Photos des interventions' },
        { to: '/devis-gratuit', label: 'Devis gratuit' },
        { to: '/contact', label: 'Coordonnées et devis' },
        { to: '/plan-du-site', label: 'Plan du site' }
      ];

  useEffect(() => {
    const header = headerRef.current;
    const page = document.documentElement;
    const updateScrollOffset = () => {
      page.style.setProperty('--site-header-height', `${header.offsetHeight}px`);
    };
    updateScrollOffset();
    const observer = new ResizeObserver(updateScrollOffset);
    observer.observe(header);
    return () => {
      observer.disconnect();
      page.style.removeProperty('--site-header-height');
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  useEffect(() => {
    const openQuickBook = (event) => {
      setQuickBookData(event?.detail || null);
      setShowQuickBook(true);
    };
    window.addEventListener('cmpf-open-book-panel', openQuickBook);
    document.addEventListener('cmpf-open-book-panel', openQuickBook);
    return () => {
      window.removeEventListener('cmpf-open-book-panel', openQuickBook);
      document.removeEventListener('cmpf-open-book-panel', openQuickBook);
    };
  }, []);

  return (
    <div className={hasInlineQuote ? 'cmpf-site has-inline-quote' : 'cmpf-site'} lang={isArabic ? 'ar' : 'fr'} dir={isArabic ? 'rtl' : 'ltr'}>
      <div ref={headerRef} className="site-header">
        <header className="top-bar">
          <div className="container top-bar-inner">
            <div className="top-bar-contact">
              <a
                className="top-bar-link"
                href={mobileContact.telephone}
                onClick={() => trackConversion('call_topbar')}
              >
                <i className="bi bi-telephone-fill" aria-hidden="true" />
                <bdi dir="ltr">{phones.join(' | ')}</bdi>
              </a>
              <span className="top-bar-sep d-none d-sm-inline" aria-hidden="true">|</span>
              <a className="top-bar-link" href={`mailto:${content.email || 'contact@emas.ma'}`}>
                <i className="bi bi-envelope-fill" aria-hidden="true" />
                <span>{content.email || 'contact@emas.ma'}</span>
              </a>
              <span className="top-bar-badge d-none d-lg-inline-flex">
                <i className="bi bi-clock-fill" aria-hidden="true" />
                <span>{isArabic ? '7 أيام / 7 · الدار البيضاء والنواحي' : '7j/7 · Casablanca & environs'}</span>
              </span>
            </div>

            <div className="top-bar-actions">
              <div className="top-bar-socials" role="group" aria-label={isArabic ? 'حسابات التواصل الاجتماعي' : 'Réseaux sociaux EMAS Nettoyage'}>
                <a
                  className="top-bar-social-btn facebook"
                  href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl || encodeURIComponent('https://emasnettoyage.ma')}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook EMAS Nettoyage"
                  title="Facebook"
                >
                  <i className="bi bi-facebook" aria-hidden="true" />
                </a>
                <a
                  className="top-bar-social-btn instagram"
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram EMAS Nettoyage"
                  title="Instagram"
                >
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">
                    <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334" />
                  </svg>
                </a>
                <a
                  className="top-bar-social-btn linkedin"
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl || encodeURIComponent('https://emasnettoyage.ma')}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn EMAS Nettoyage"
                  title="LinkedIn"
                >
                  <i className="bi bi-linkedin" aria-hidden="true" />
                </a>
                <a
                  className="top-bar-social-btn whatsapp"
                  href={mobileContact.whatsapp(contextualMessage)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp EMAS Nettoyage"
                  title="WhatsApp"
                  onClick={() => trackConversion('whatsapp_topbar')}
                >
                  <i className="bi bi-whatsapp" aria-hidden="true" />
                </a>
              </div>
              <Link className="top-bar-lang" to={switchPath} lang={isArabic ? 'fr' : 'ar'} hrefLang={isArabic ? 'fr-MA' : 'ar-MA'} onClick={() => setOpenMenuPath(null)}>
                {isArabic ? 'Français' : 'العربية'}
              </Link>
            </div>
          </div>
        </header>

        <nav className="navbar navbar-expand-lg cmpf-nav">
          <div className="container">
            <NavLink className="navbar-brand fw-bold d-flex align-items-center gap-2" to={isArabic ? '/ar' : '/'} onClick={() => setOpenMenuPath(null)}>
              <img src={logo} alt={`${content.company} logo`} className="brand-logo" width="145" height="93" decoding="async" />
            </NavLink>
            <button
              className="navbar-toggler"
              type="button"
              aria-controls="cmpfMenu"
              aria-expanded={menuOpen}
              aria-label={isArabic ? 'إظهار أو إخفاء القائمة' : 'Afficher ou masquer le menu'}
              onClick={() => setOpenMenuPath((prev) => (prev === location.pathname ? null : location.pathname))}
            >
              <span className="navbar-toggler-icon" />
            </button>
            <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`} id="cmpfMenu">
              <ul className="navbar-nav ms-auto gap-lg-2">
                {navItems.map((item) => (
                  <li className="nav-item" key={item.to}>
                    <NavLink className="nav-link" to={item.to} onClick={() => setOpenMenuPath(null)}>{item.label}</NavLink>
                  </li>
                ))}
              </ul>
              <NavLink className="nav-contact-cta ms-lg-3 mt-3 mt-lg-0" to={isArabic ? sectionLocales.contact['ar-MA'] : '/devis-gratuit'} onClick={() => setOpenMenuPath(null)}>
                <i className="bi bi-clipboard-check" aria-hidden="true" />
                <span>{isArabic ? 'اطلب عرض سعر مجاني' : 'Devis gratuit'}</span>
              </NavLink>
            </div>
          </div>
        </nav>
      </div>

      <Outlet />

      <footer className="site-footer-creative">
        <div className="footer-glow footer-glow-left" />
        <div className="footer-glow footer-glow-right" />
        <div className="container position-relative">
          <div className="row g-4">
            <div className="col-lg-5">
              <div className="footer-brand-card h-100">
                <div className="footer-logo-wrap">
                  <img src={logoSmall} alt={`${content.company} logo`} className="footer-logo-img" width="68" height="44" loading="lazy" decoding="async" />
                  <div>
                    <div className="h4 mb-0 notranslate" translate="no">EMAS Nettoyage</div>
                    <small>{isArabic ? 'تنظيف احترافي بالدار البيضاء' : 'Nettoyage Professionnel'}</small>
                  </div>
                </div>
                <p className="mt-3 mb-3">
                  {isArabic
                    ? 'خدمات تنظيف متكاملة للمنازل والمكاتب والمحلات التجارية ومواقع الأشغال والزجاج والمفروشات والأجزاء المشتركة.'
                    : 'Nettoyage complet pour maisons, bureaux, commerces, chantiers, vitres, textiles et espaces communs.'}
                </p>
                <a className="link-light" href={`https://wa.me/${whatsappDigits}`} target="_blank" rel="noreferrer" onClick={() => trackConversion('whatsapp_footer')}>
                  <i className="bi bi-whatsapp me-2" aria-hidden="true" />{isArabic ? 'تواصل مع إيماس عبر واتساب' : 'Contacter EMAS sur WhatsApp'}
                </a>
                {shareUrl && (
                  <div className="mt-3">
                    <p className="mb-2">{isArabic ? 'مشاركة هذه الصفحة' : 'Partager cette page'}</p>
                    <div className="footer-socials" role="group" aria-label={isArabic ? 'مشاركة هذه الصفحة' : 'Partager cette page'}>
                      <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noreferrer" aria-label="Partager sur Facebook" title="Facebook">
                        <i className="bi bi-facebook" aria-hidden="true" />
                      </a>
                      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`} target="_blank" rel="noreferrer" aria-label="Partager sur LinkedIn" title="LinkedIn">
                        <i className="bi bi-linkedin" aria-hidden="true" />
                      </a>
                      <a href={`https://wa.me/?text=${shareUrl}`} target="_blank" rel="noreferrer" aria-label="Partager sur WhatsApp" title="WhatsApp">
                        <i className="bi bi-whatsapp" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="footer-title h6">{isArabic ? 'روابط سريعة' : 'Liens rapides'}</div>
              <ul className="footer-links">
                {quickLinks.map((item) => (
                  <li key={item.to}><NavLink to={item.to}>{item.label}</NavLink></li>
                ))}
              </ul>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="footer-title h6">{isArabic ? 'خدمات التنظيف' : 'Services de nettoyage'}</div>
              <ul className="footer-links">
                <li><Link to={isArabic ? CAR_WASH_AR_PATH : CAR_WASH_PATH}>{isArabic ? CAR_WASH_AR_TITLE : CAR_WASH_TITLE}</Link></li>
                {isArabic
                  ? arabicServiceLinks.map(({ to, label }) => (
                      <li key={to}><NavLink to={to}>{label}</NavLink></li>
                    ))
                  : (
                    <>
                      {detailedServices.map(({ slug, seoTitle }) => (
                        <li key={slug}><NavLink to={`/services/${slug}`}>{seoTitle}</NavLink></li>
                      ))}
                      {specializedServiceCatalog.map(({ slug, title }) => (
                        <li key={slug}><NavLink to={specializedServicePath(slug)}>{title}</NavLink></li>
                      ))}
                    </>
                  )}
              </ul>
            </div>

          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {content.company}. {isArabic ? 'جميع الحقوق محفوظة.' : 'Tous droits réservés.'}</span>
            <span>{isArabic ? 'تنظيف وصيانة وتعقيم احترافي للأفراد والشركات بالدار البيضاء.' : 'Nettoyage, entretien et désinfection pour particuliers et professionnels.'}</span>
          </div>
        </div>
      </footer>

      <div className="floating-actions">
        <a className="floating-btn whatsapp-btn" href={mobileContact.whatsapp(contextualMessage)} target="_blank" rel="noreferrer" aria-label="WhatsApp" title="WhatsApp" onClick={() => trackConversion('whatsapp_floating')}>
          <i className="bi bi-whatsapp" />
        </a>
        <a className="floating-btn call-btn" href={mobileContact.telephone} aria-label={isArabic ? 'اتصل بنا' : 'Appeler'} title={isArabic ? 'اتصل بنا' : 'Appeler'} onClick={() => trackConversion('call_floating')}>
          <i className="bi bi-telephone-fill" />
        </a>
      </div>

      <nav className="mobile-contact-bar" aria-label={isArabic ? 'اتصال سريع' : 'Contact rapide'}>
        <a href={mobileContact.telephone} onClick={() => trackConversion('call_mobile_bar')}>
          <i className="bi bi-telephone-fill" aria-hidden="true" /> {isArabic ? 'اتصل الآن' : 'Appeler maintenant'}
        </a>
        <a href={mobileContact.whatsapp(contextualMessage)} onClick={() => trackConversion('whatsapp_mobile_bar')}>
          <i className="bi bi-whatsapp" aria-hidden="true" /> {isArabic ? 'عرض سعر واتساب' : 'Devis WhatsApp'}
        </a>
      </nav>

      <QuoteModal
        isOpen={showQuickBook}
        onClose={() => setShowQuickBook(false)}
        initialData={quickBookData}
        language={isArabic ? 'ar' : 'fr'}
      />

      <ChatAssistant key={isArabic ? 'ar' : 'fr'} language={isArabic ? 'ar' : 'fr'} />
    </div>
  );
}

export default SiteShell;
