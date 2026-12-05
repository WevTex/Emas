import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { detailedServices } from '../data/servicesData';
import { localAreaPhrase, localAreas } from '../data/localServiceAreas';
import { localServiceProfiles } from '../data/localServiceProfiles';
import { publicPages } from '../routes';
import { toAbsoluteUrl } from '../seo/site';
import { contactLinks, QUOTE_PHONE, quoteMessage } from '../utils/contactLinks';
import logo from '../assets/logo.webp';
import logoSmall from '../assets/logo-sm.webp';
import ChatAssistant from './ChatAssistant';
import QuoteModal from './QuoteModal';

function SiteShell() {
  const { content } = useSiteData();
  const location = useLocation();
  const path = location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
  const [, section, serviceSlug, areaSlug, extraSegment] = path.split('/');
  const isLocalServicePage = section === 'services' && areaSlug && !extraSegment
    && Object.hasOwn(localServiceProfiles, serviceSlug) && localAreas.some(({ slug }) => slug === areaSlug);
  const isPublicPage = publicPages.some((page) => page.path === path)
    || detailedServices.some((service) => `/services/${service.slug}` === path)
    || (section === 'zones' && !areaSlug && localAreas.some(({ slug }) => slug === serviceSlug))
    || isLocalServicePage;
  const shareUrl = isPublicPage ? encodeURIComponent(toAbsoluteUrl(path)) : '';
  const [openMenuPath, setOpenMenuPath] = useState(null);
  const menuOpen = openMenuPath === location.pathname;
  const [showQuickBook, setShowQuickBook] = useState(false);
  const [quickBookData, setQuickBookData] = useState(null);
  const phones = Array.isArray(content.phones) && content.phones.length ? content.phones : [content.phone];
  const phoneRaw = content.phone || '';
  const whatsappDigits = phoneRaw.replace(/\D/g, '');
  const activeArea = localAreas.find(({ slug }) => slug === (section === 'zones' ? serviceSlug : isLocalServicePage ? areaSlug : null));
  const serviceLabel = section === 'services' ? localServiceProfiles[serviceSlug]?.label
    : path === '/services-entreprises' ? 'Nettoyage pour entreprises'
      : section === 'ar' && serviceSlug === 'services' ? localServiceProfiles[areaSlug]?.label : undefined;
  const mobileContact = contactLinks(QUOTE_PHONE);
  const contextualMessage = quoteMessage(activeArea ? localAreaPhrase(activeArea) : undefined, serviceLabel);
  const hasInlineQuote = path === '/devis-gratuit';
  const activeBookPhone = quickBookData?.phone || content.phone || '';
  const activeBookEmail = quickBookData?.email || content.email || '';
  const activeBookAddress = quickBookData?.address || '';
  const activeBookMessage = quickBookData?.message || 'Demande de devis nettoyage.';
  const activeBookPhoneDigits = activeBookPhone.replace(/[^\d+]/g, '');
  const activeBookWhatsappDigits = activeBookPhone.replace(/\D/g, '');
  const activeBookTitle = quickBookData?.title || 'Cellule Devis Nettoyage';
  const activeBookCopy =
    quickBookData?.copy ||
    'Appelez-nous ou ecrivez sur WhatsApp. Notre equipe vous repond rapidement pour planifier une intervention de nettoyage.';

  const quickLinks = [
    { to: '/', label: 'Accueil EMAS' },
    { to: '/services', label: 'Catalogue des prestations' },
    { to: '/zones', label: 'Quartiers et communes' },
    { to: '/services-entreprises', label: 'Nettoyage pour entreprises' },
    { to: '/fleet', label: 'Équipes et zones d’intervention' },
    { to: '/gallery', label: 'Photos des interventions' },
    { to: '/devis-gratuit', label: 'Devis gratuit' },
    { to: '/contact', label: 'Coordonnées et devis' }
  ];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  useEffect(() => {
    const selector = '.service-card, .long-card, .partner-card, .faq-item, .fleet-card, .partners-strip, .review-feature-card, .review-note-card, .reviews-quality-strip, .number-card, .about-premium-card, .timeline-card, .testimonial-card, .blog-card';
    const nodes = Array.from(document.querySelectorAll(selector)).filter(
      (node) => !node.closest('.hero-section, .inner-hero, .service-detail-hero, .local-silo-hero')
    );

    nodes.forEach((node) => node.classList.add('scroll-fade-up'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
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
    <div className={hasInlineQuote ? 'cmpf-site has-inline-quote' : 'cmpf-site'} lang="fr">
      <header className="top-bar py-2">
        <div className="container d-flex justify-content-between align-items-center flex-wrap gap-2">
          <span><i className="bi bi-telephone me-2" />{phones.join(' | ')}</span>
          <span><i className="bi bi-envelope me-2" />{content.email}</span>
        </div>
      </header>

      <nav className="navbar navbar-expand-lg sticky-top cmpf-nav">
        <div className="container">
          <NavLink className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/" onClick={() => setOpenMenuPath(null)}>
            <img src={logo} alt={`${content.company} logo`} className="brand-logo" width="145" height="93" decoding="async" />
          </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            aria-controls="cmpfMenu"
            aria-expanded={menuOpen}
            aria-label="Afficher ou masquer le menu"
            onClick={() => setOpenMenuPath((prev) => (prev === location.pathname ? null : location.pathname))}
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`} id="cmpfMenu">
            <ul className="navbar-nav ms-auto gap-lg-2">
              <li className="nav-item"><NavLink className="nav-link" to="/" onClick={() => setOpenMenuPath(null)}>Accueil</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/services" onClick={() => setOpenMenuPath(null)}>Services</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/services-entreprises" onClick={() => setOpenMenuPath(null)}>Services aux Entreprises</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/zones" onClick={() => setOpenMenuPath(null)}>Zones</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/gallery" onClick={() => setOpenMenuPath(null)}>Galerie</NavLink></li>
            </ul>
            <NavLink className="nav-contact-cta ms-lg-3 mt-3 mt-lg-0" to="/devis-gratuit" onClick={() => setOpenMenuPath(null)}>
              <i className="bi bi-clipboard-check" aria-hidden="true" />
              <span>Devis gratuit</span>
            </NavLink>
          </div>
        </div>
      </nav>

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
                    <small>Nettoyage Professionnel</small>
                  </div>
                </div>
                <p className="mt-3 mb-3">Nettoyage complet pour maisons, bureaux, commerces, chantiers, vitres, textiles et espaces communs.</p>
                <a className="link-light" href={`https://wa.me/${whatsappDigits}`} target="_blank" rel="noreferrer">
                  <i className="bi bi-whatsapp me-2" aria-hidden="true" />Contacter EMAS sur WhatsApp
                </a>
                {shareUrl && (
                  <div className="mt-3">
                    <p className="mb-2">Partager cette page</p>
                    <div className="footer-socials" role="group" aria-label="Partager cette page">
                      <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noreferrer" aria-label="Partager sur Facebook" title="Partager sur Facebook">
                        <i className="bi bi-facebook" aria-hidden="true" />
                      </a>
                      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`} target="_blank" rel="noreferrer" aria-label="Partager sur LinkedIn" title="Partager sur LinkedIn">
                        <i className="bi bi-linkedin" aria-hidden="true" />
                      </a>
                      <a href={`https://wa.me/?text=${shareUrl}`} target="_blank" rel="noreferrer" aria-label="Partager sur WhatsApp" title="Partager sur WhatsApp">
                        <i className="bi bi-whatsapp" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="footer-title h6">Liens rapides</div>
              <ul className="footer-links">
                {quickLinks.map((item) => (
                  <li key={item.to}><NavLink to={item.to}>{item.label}</NavLink></li>
                ))}
              </ul>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="footer-title h6">Services de nettoyage</div>
              <ul className="footer-links">
                {detailedServices.map(({ slug, seoTitle }) => (
                  <li key={slug}><NavLink to={`/services/${slug}`}>{seoTitle}</NavLink></li>
                ))}
              </ul>
            </div>

          </div>

          <div className="footer-bottom">
            <span>(c) {new Date().getFullYear()} {content.company}. Tous droits reserves.</span>
            <span>Nettoyage, entretien et desinfection pour particuliers et professionnels.</span>
          </div>
        </div>
      </footer>

      <div className="floating-actions">
        <a className="floating-btn whatsapp-btn" href={mobileContact.whatsapp(contextualMessage)} target="_blank" rel="noreferrer" aria-label="WhatsApp" title="WhatsApp">
          <i className="bi bi-whatsapp" />
        </a>
        <a className="floating-btn call-btn" href={mobileContact.telephone} aria-label="Appeler" title="Appeler">
          <i className="bi bi-telephone-fill" />
        </a>
      </div>

      <nav className="mobile-contact-bar" aria-label="Contact rapide">
        <a href={mobileContact.telephone}><i className="bi bi-telephone-fill" aria-hidden="true" /> Appeler maintenant</a>
        <a href={mobileContact.whatsapp(contextualMessage)}><i className="bi bi-whatsapp" aria-hidden="true" /> Devis WhatsApp</a>
      </nav>

      <QuoteModal
        isOpen={showQuickBook}
        onClose={() => setShowQuickBook(false)}
        initialData={quickBookData}
      />

      <ChatAssistant />
    </div>
  );
}

export default SiteShell;
