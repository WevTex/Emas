import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import Seo from '../components/Seo';
import { optimizedPhoto, resolveMediaPath, responsiveImage } from '../utils/resolveMediaPath';
import ServiceCardImage from '../components/ServiceCardImage';
import { getServiceSlug } from '../data/servicesData';
import {
  buildFaqSchema,
  buildOrganizationSchema,
  buildWebPageSchema,
  buildWebsiteSchema
} from '../seo/schemas';

const homeFaqs = [
  { q: 'EMAS Nettoyage intervient-elle 7j/7 ?', a: 'Oui, nos equipes organisent des interventions rapides selon vos horaires, pour domicile, bureaux, commerces et chantiers.' },
  { q: 'Quels services de nettoyage proposez-vous ?', a: 'Nettoyage a domicile, bureaux, fin de chantier, vitrerie, tapis, canapes, espaces communs et desinfection.' },
  { q: 'Intervenez-vous pour les evenements ?', a: 'Oui, nous assurons le nettoyage avant, pendant et apres les evenements, salons, receptions, chantiers et sites professionnels.' },
  { q: 'Pouvez-vous proposer un contrat regulier ?', a: 'Oui, nous preparons un planning d entretien quotidien, hebdomadaire ou mensuel avec controle qualite.' }
];


function AnimatedStatValue({ value }) {
  const valueRef = useRef(null);
  const isInView = useInView(valueRef, { once: true, amount: 0.2 });
  const [displayValue, setDisplayValue] = useState(value);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!value || typeof value !== 'string') return;
    const match = value.match(/(\d+(?:[.,]\d+)?)/);
    if (!isInView || !match) {
      return;
    }

    const numericRaw = match[0].replace(/,/g, '');
    const target = Number(numericRaw);
    if (Number.isNaN(target)) {
      return;
    }

    const hasDecimal = numericRaw.includes('.');
    const decimals = hasDecimal ? numericRaw.split('.')[1].length : 0;
    const prefix = value.slice(0, match.index);
    const suffix = value.slice((match.index ?? 0) + match[0].length);
    const duration = 1900;
    let rafId;

    const formatNumber = (num) => {
      const fixed = decimals > 0 ? num.toFixed(decimals) : Math.round(num);
      return new Intl.NumberFormat('fr-FR', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      }).format(Number(fixed));
    };

    setIsRunning(true);
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      const current = target * eased;
      setDisplayValue(`${prefix}${formatNumber(current)}${suffix}`);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
        setIsRunning(false);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isInView, value]);

  return <span ref={valueRef} className={isRunning ? 'count-pop' : ''}>{displayValue}</span>;
}

function getStatIcon(label, index) {
  const text = label.toLowerCase();
  if (text.includes('espace') || text.includes('nettoy')) return 'bi bi-stars';
  if (text.includes('intervention')) return 'bi bi-calendar-check';
  if (text.includes('agent') || text.includes('equipe') || text.includes('equipes')) return 'bi bi-people-fill';
  if (text.includes('client') || text.includes('satisf')) return 'bi bi-hand-thumbs-up-fill';
  if (text.includes('dispatch')) return 'bi bi-activity';
  if (text.includes('response') || text.includes('time')) return 'bi bi-stopwatch-fill';
  if (text.includes('cities') || text.includes('covered')) return 'bi bi-geo-alt-fill';
  const fallback = ['bi bi-stars', 'bi bi-shield-check', 'bi bi-graph-up-arrow', 'bi bi-brush-fill'];
  return fallback[index % fallback.length];
}

function HomePage() {
  const { content, apiBaseUrl } = useSiteData();
  const [openFaq, setOpenFaq] = useState(0);
  const phoneDigits = (content.phone || '').replace(/[^\d+]/g, '');
  const whatsappDigits = (content.phone || '').replace(/\D/g, '');
  const heroImage = content?.hero?.backgroundImage || 'hero.jpeg';
  const resolvedHeroImage = resolveMediaPath(optimizedPhoto(heroImage), apiBaseUrl);
  const isDefaultHero = resolvedHeroImage.endsWith('/hero.webp') || resolvedHeroImage === 'hero.webp';
  const mobileHeroImage = isDefaultHero ? resolveMediaPath('hero-mobile.webp') : resolvedHeroImage;

  const heroBackgrounds = useMemo(
    () => [
      {
        src: resolvedHeroImage,
        alt: isDefaultHero
          ? 'Nettoyage d’une façade vitrée en hauteur'
          : 'Illustration des services de nettoyage d’EMAS'
      },
      { src: resolveMediaPath('hero-2.webp'), alt: 'Maison contemporaine avec de grandes baies vitrées' },
      { src: resolveMediaPath('hero-3.webp'), alt: 'Villa avec piscine, terrasse et baies vitrées' },
      { src: resolveMediaPath('hero-4.webp'), alt: 'Couloir de bureaux avec cloisons vitrées' }
    ],
    [resolvedHeroImage, isDefaultHero]
  );
  const [heroBgIndex, setHeroBgIndex] = useState(0);
  const activeHeroImage = heroBackgrounds[heroBgIndex];

  const prevHeroBg = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setHeroBgIndex((prev) => (prev - 1 + heroBackgrounds.length) % heroBackgrounds.length);
  };

  const nextHeroBg = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setHeroBgIndex((prev) => (prev + 1) % heroBackgrounds.length);
  };

  const openQuickBookPanel = (detail, event) => {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    // Dispatch on both window and document for better compatibility across browsers.
    window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent('cmpf-open-book-panel', { detail }));
      document.dispatchEvent(new CustomEvent('cmpf-open-book-panel', { detail }));
    }, 0);
  };

  const leftFaqs = homeFaqs.slice(0, Math.ceil(homeFaqs.length / 2));
  const rightFaqs = homeFaqs.slice(Math.ceil(homeFaqs.length / 2));


  const [featuredReview, ...compactReviews] = content.testimonials || [];

  return (
    <>
      <link rel="preload" as="image" href={resolvedHeroImage} media={mobileHeroImage === resolvedHeroImage ? undefined : '(min-width: 768px)'} fetchPriority="high" />
      {mobileHeroImage !== resolvedHeroImage && (
        <link rel="preload" as="image" href={mobileHeroImage} media="(max-width: 767.98px)" fetchPriority="high" />
      )}
      <Seo
        title="Société de nettoyage Casablanca Maroc"
        description="EMAS Nettoyage intervient à Casablanca, Rabat et partout au Maroc : femme de ménage, entretien de bureaux, nettoyage après travaux, vitres, tapis et canapés."
        path="/"
        image="/hero.webp"
        keywords="nettoyage maroc, nettoyage casablanca, nettoyage bureaux, grand nettoyage, nettoyage fin de chantier, societe de nettoyage"
        structuredData={[
          buildOrganizationSchema(content),
          buildWebsiteSchema(),
          buildWebPageSchema({
            name: 'Accueil EMAS Nettoyage',
            path: '/',
            description: 'Services de nettoyage professionnel pour particuliers et entreprises au Maroc.'
          }),
          buildFaqSchema(homeFaqs)
        ]}
      />
      <section className="hero-section">
        <picture>
          <source media="(max-width: 767.98px)" srcSet={heroBgIndex === 0 ? mobileHeroImage : activeHeroImage.src} />
          <img src={activeHeroImage.src} alt={activeHeroImage.alt} className="hero-background" fetchPriority="high" decoding="async" />
        </picture>
        <div className="hero-overlay" />
        
        {/* Navigation Buttons to switch background images */}
        <button
          type="button"
          className="hero-nav-btn hero-nav-prev"
          onClick={prevHeroBg}
          aria-label="Arrière-plan précédent"
        >
          <i className="bi bi-chevron-left" />
        </button>
        <button
          type="button"
          className="hero-nav-btn hero-nav-next"
          onClick={nextHeroBg}
          aria-label="Arrière-plan suivant"
        >
          <i className="bi bi-chevron-right" />
        </button>

        <div className="container position-relative">
          <div className="hero-content">
            <h1>{content.hero.title}</h1>
            <p>{content.hero.subtitle}</p>
            <div className="hero-urgency-note">
              <i className="bi bi-stars" />
              <span>Nettoyage Rapide - Devis et Planning Flexibles</span>
            </div>
            <div className="hero-actions-wrap">
              <a className="hero-action-btn hero-call-btn" href={`tel:${phoneDigits}`}>
                <i className="bi bi-telephone-fill" />
                <span>Appeler: 07 25 57 25 50</span>
              </a>
              <a className="hero-action-btn hero-wa-btn" href={`https://wa.me/${whatsappDigits}`} target="_blank" rel="noreferrer">
                <i className="bi bi-whatsapp" />
                <span>WhatsApp: 07 25 57 25 50</span>
              </a>
            </div>
            <div className="hero-secondary-action d-flex flex-wrap gap-2 justify-content-center">
              <button
                type="button"
                className="btn btn-emergency fw-bold px-4 py-2 rounded-pill shadow-sm"
                onClick={(e) => openQuickBookPanel({ title: 'Demande de Devis Gratuit' }, e)}
              >
                <i className="bi bi-file-earmark-text-fill me-1" /> Demander un Devis Gratuit
              </button>
              <Link to="/services" className="btn btn-light">{content.hero.ctaSecondary}</Link>
            </div>
          </div>
        </div>

        {/* Hero Background Indicator Dots */}
        <div className="hero-bg-indicator">
          <div className="hero-bg-dots">
            {heroBackgrounds.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`hero-bg-dot ${i === heroBgIndex ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setHeroBgIndex(i);
                }}
                aria-label={`Aller à l'arrière-plan ${i + 1}`}
              />
            ))}
          </div>
          <span>{heroBgIndex + 1}/{heroBackgrounds.length}</span>
        </div>

        <div className="hero-wave" />
      </section>

      <div className="home-creative">
      <section className="section services-section" id="services">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge px-3 py-2 rounded-pill mb-2" style={{ background: '#e1f2ff', color: '#04508d', fontWeight: 700, fontSize: '0.85rem' }}>
              <i className="bi bi-stars me-1" /> NOS PRESTATIONS PROFESSIONNELLES
            </span>
            <h2 className="section-title">Services de Nettoyage</h2>
            <p className="section-copy mx-auto" style={{ maxWidth: '680px' }}>
              Une gamme complete de prestations de nettoyage professionnel adaptees aux particuliers, entreprises, commerces et chantiers avec un standard de qualite rigoureux.
            </p>
          </div>

          <div className="row g-4 mt-2">
            {content.services.map((service, idx) => (
              <div
                key={service.title}
                className="col-12 col-md-6 col-lg-4"
              >
                <div className="home-service-card h-100">
                  <ServiceCardImage service={service} defaultIdx={idx} />
                  <div className="home-service-body">
                    <h3 className="m-0">
                      <Link
                        to={`/services/${getServiceSlug(service)}`}
                        className="home-service-title"
                      >
                        <span>{service.title}</span>
                        <i className="bi bi-arrow-right" aria-hidden="true" />
                      </Link>
                    </h3>
                    <p>{service.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <Link to="/services" className="btn btn-emergency btn-lg px-5 py-3 shadow-sm rounded-pill fw-bold">
              <i className="bi bi-grid-fill me-2" />
              Découvrir Tous Nos Services & Tarifs
            </Link>
          </div>
        </div>
      </section>

      <section className="section home-about-premium">
        <div className="container">
          <h2 className="section-title">Qui Sommes-Nous ?</h2>
          <p className="home-about-lead text-center">
            EMAS Nettoyage est une société de nettoyage au Maroc. Nos équipes interviennent à domicile et en entreprise à Casablanca, Mohammedia, Rabat, Marrakech et Tanger.
            Consultez nos <Link to="/fleet">zones d’intervention au Maroc</Link> et indiquez votre ville dans votre demande de devis.
          </p>
          <div className="row g-4 mt-2 align-items-stretch">
            <div className="col-lg-5">
              <div className="about-photo-wrap h-100">
                <img
                  src={isDefaultHero ? resolveMediaPath('hero-400w.webp') : resolvedHeroImage}
                  srcSet={isDefaultHero ? `${resolveMediaPath('hero-400w.webp')} 420w, ${resolveMediaPath('hero-mobile.webp')} 768w` : undefined}
                  sizes="(max-width: 991px) 92vw, 450px"
                  alt={heroBackgrounds[0].alt}
                  className="about-photo"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <div className="col-lg-7">
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="about-premium-card h-100">
                    <span className="about-badge">À Domicile</span>
                    <span className="about-card-icon"><i className="bi bi-house-check-fill" /></span>
                    <h3 className="about-card-title h5">Nettoyage à Domicile</h3>
                    <p>Intervention sur mesure pour villas et appartements : entretien régulier, grand ménage, vitres, canapés et remise en état complète.</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="about-premium-card h-100">
                    <span className="about-badge">Équipe</span>
                    <span className="about-card-icon"><i className="bi bi-people-fill" /></span>
                    <h3 className="about-card-title h5">Équipe Pro & Femmes de Ménage</h3>
                    <p>Agents qualifiés et femmes de ménage expérimentées, ponctuelles, de confiance et formées aux exigences de propreté les plus strictes.</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="about-premium-card h-100">
                    <span className="about-badge">Équipement</span>
                    <span className="about-card-icon"><i className="bi bi-tools" /></span>
                    <h3 className="about-card-title h5">Matériel Professionnel</h3>
                    <p>Machines industrielles de haute performance : injecteurs-extracteurs pour tissus, monobrosses, nettoyeurs haute pression et perches télescopiques.</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="about-premium-card h-100">
                    <span className="about-badge">Professionnel</span>
                    <span className="about-card-icon"><i className="bi bi-building-check" /></span>
                    <h3 className="about-card-title h5">Bureaux & Chantiers</h3>
                    <p>Entretien quotidien ou périodique de locaux professionnels, open spaces, commerces et nettoyage en profondeur de fin de chantier.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="ops-section" className="section cmpf-ops-section">
        <div className="container">
          <div className="row g-4 align-items-center">
            <motion.div
              className="col-lg-7"
              initial={{ opacity: 0, x: -34 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
            >
              <h2 className="section-title text-start mb-3">Equipe EMAS Nettoyage: Organisation, Qualite et Fiabilite</h2>
              <p className="section-copy mb-3">
                EMAS Nettoyage planifie chaque passage, prépare les produits adaptés et contrôle le résultat.
              </p>
              <p className="section-copy mb-4">
                Nos agents interviennent avec methode et discretion pour livrer des espaces propres et agreables.
              </p>
              <div className="row g-3">
                <div className="col-sm-6">
                  <div className="ops-mini-card h-100">
                    <i className="bi bi-activity" />
                    <h3 className="ops-card-title h6">Planning Clair</h3>
                    <p>Organisation des passages selon vos contraintes et priorites.</p>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="ops-mini-card h-100">
                    <i className="bi bi-stopwatch-fill" />
                    <h3 className="ops-card-title h6">Intervention Rapide</h3>
                    <p>Equipe disponible pour nettoyage ponctuel ou contrat regulier.</p>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="ops-mini-card h-100">
                    <i className="bi bi-shield-check" />
                    <h3 className="ops-card-title h6">Service Fiable</h3>
                    <p>Methodes de nettoyage claires, controle final et respect des lieux.</p>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="ops-mini-card h-100">
                    <i className="bi bi-people-fill" />
                    <h3 className="ops-card-title h6">Équipe encadrée</h3>
                    <p>Agents formes, supervises et informes des attentes de chaque client.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="col-lg-5"
              initial={{ opacity: 0, x: 34 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.08 }}
            >
              <div className="ops-photo-grid">
                <div className="ops-photo-main">
                  <img
                    {...responsiveImage('7.webp', '', '(max-width: 576px) 92vw, 300px')}
                    alt="Equipe EMAS Nettoyage avec aspirateur professionnel"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="ops-photo-small ops-photo-small-top">
                  <img
                    {...responsiveImage('1.webp', '', '(max-width: 576px) 45vw, 240px')}
                    alt="Nettoyage soigne d une cuisine"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="ops-photo-small ops-photo-small-bottom">
                  <img
                    {...responsiveImage('6.webp', '', '(max-width: 576px) 45vw, 240px')}
                    alt="Desinfection professionnelle des surfaces"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="ops-photo-badge">
                  <span className="d-block">Controle Qualite</span>
                  <strong>7j/7</strong>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section stats-band">
        <div className="container">
          <div className="stats-header text-center mb-4">
            <h2 className="section-title text-white mb-2">EMAS Nettoyage en Chiffres</h2>
            <p className="stats-subtitle mb-0">Des indicateurs qui montrent le volume d interventions, la qualite des equipes et la satisfaction client.</p>
          </div>
          <div className="row g-4">
            {content.stats.map((item, index) => (
              (() => {
                const normalizedLabel = String(item.label || '').toLowerCase();
                const safeValue = normalizedLabel.includes('service disponible') ? '7j/7' : item.value;
                return (
              <motion.div
                className="col-6 col-lg-3"
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
              >
                <div className="stat-card text-center h-100">
                  <div className="stat-icon-badge"><i className={getStatIcon(item.label, index)} /></div>
                  <div className="stat-value"><AnimatedStatValue value={safeValue} /></div>
                  <div className="stat-label">{item.label}</div>
                </div>
              </motion.div>
                );
              })()
            ))}
          </div>
        </div>
      </section>



      <section className="section reviews-creative-section">
        <div className="container">
          <h2 className="section-title">Témoignages clients</h2>
          <p className="reviews-subtitle">Avec EMAS Nettoyage, chaque espace retrouve une sensation propre, saine et accueillante.</p>
          {featuredReview && (
            <div className="reviews-studio mt-4">
              <motion.article
                className="review-feature-card"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55 }}
              >
                <div className="review-feature-top">
                  <div className="review-person-pill">
                    <div>
                      <h3 className="review-name h6">{featuredReview.name}</h3>
                      <span>{featuredReview.role}</span>
                    </div>
                  </div>
                </div>

                <p className="review-feature-text">"{featuredReview.text}"</p>

              </motion.article>

              <div className="reviews-side-stack">
                {compactReviews.map((person, index) => (
                  <motion.article
                    className="review-note-card"
                    key={person.name}
                    initial={{ opacity: 0, x: 28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: 0.08 * index }}
                  >
                    <div className="review-note-top">
                      <div>
                        <h3 className="review-name h6">{person.name}</h3>
                        <span>{person.role}</span>
                      </div>
                      <i className="bi bi-quote review-note-quote" />
                    </div>
                    <p>"{person.text}"</p>
                  </motion.article>
                ))}
              </div>

              <motion.div
                className="reviews-quality-strip"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: 0.12 }}
              >
                <span><i className="bi bi-stars" /> Proprete</span>
                <span><i className="bi bi-clock-history" /> Ponctualite</span>
                <span><i className="bi bi-shield-check" /> Discretion</span>
              </motion.div>
            </div>
          )}
        </div>
      </section>

      <section className="section light-area">
        <div className="container">
          <h2 className="section-title">Les Questions Frequentes</h2>
          <div className="row g-3 mt-2">
            <div className="col-md-6">
              {leftFaqs.map((item, idx) => {
                const questionIndex = idx;
                const isOpen = openFaq === questionIndex;
                return (
                  <div className={`faq-item faq-clickable mb-3 ${isOpen ? 'open' : ''}`} key={item.q}>
                    <button type="button" className="faq-toggle" onClick={() => setOpenFaq(isOpen ? -1 : questionIndex)}>
                      <span>{item.q}</span>
                      <i className={`bi ${isOpen ? 'bi-dash-lg' : 'bi-plus-lg'}`} />
                    </button>
                    {isOpen && <p className="faq-answer">{item.a}</p>}
                  </div>
                );
              })}
            </div>
            <div className="col-md-6">
              {rightFaqs.map((item, idx) => {
                const questionIndex = idx + leftFaqs.length;
                const isOpen = openFaq === questionIndex;
                return (
                  <div className={`faq-item faq-clickable mb-3 ${isOpen ? 'open' : ''}`} key={item.q}>
                    <button type="button" className="faq-toggle" onClick={() => setOpenFaq(isOpen ? -1 : questionIndex)}>
                      <span>{item.q}</span>
                      <i className={`bi ${isOpen ? 'bi-dash-lg' : 'bi-plus-lg'}`} />
                    </button>
                    {isOpen && <p className="faq-answer">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Nettoyage Evenementiel et Professionnel</h2>
          <div className="row g-4 mt-2">
            <div className="col-md-4"><div className="partner-card h-100"><h3 className="h5">Congrès et salons</h3><p>Équipe de nettoyage avant ouverture, pendant l’événement et après fermeture.</p></div></div>
            <div className="col-md-4"><div className="partner-card h-100"><h3 className="h5">Événements sportifs et culturels</h3><p>Gestion des déchets, entretien des sanitaires et des zones publiques, et remise en état des lieux.</p></div></div>
            <div className="col-md-4"><div className="partner-card h-100"><h3 className="h5">Chantiers et sites professionnels</h3><p>Nettoyage technique, poussière fine, vitres, sols et préparation avant livraison.</p></div></div>
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="container text-center">
          <h2>Besoin d un nettoyage rapide ?</h2>
          <p className="mb-4">EMAS Nettoyage intervient pour domicile, bureaux, chantiers, vitres et desinfection.</p>
          <Link
            to="/contact"
            className="btn btn-emergency"
            onClick={(event) =>
              openQuickBookPanel(
                {
                  title: 'Cellule Devis Nettoyage',
                  copy: 'Appelez-nous ou ecrivez sur WhatsApp. Nous vous aidons a choisir le service et le planning adaptes.'
                },
                event
              )
            }
          >
            Demander un Devis
          </Link>
        </div>
      </section>
      </div>
    </>
  );
}

export default HomePage;
