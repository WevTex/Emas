import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import Seo from '../components/Seo';
import IndicativePricingTable from '../components/IndicativePricingTable';
import ChantiersSection from '../components/ChantiersSection';
import { optimizedPhoto, resolveMediaPath, responsiveImage } from '../utils/resolveMediaPath';
import { trackConversion } from '../utils/contactLinks';
import ServiceCardImage from '../components/ServiceCardImage';
import CarWashServiceCard from '../components/CarWashServiceCard';
import { CAR_WASH_PATH, CAR_WASH_SLUG, CAR_WASH_TITLE } from '../data/carWashService';
import { getServiceBySlug, getServiceSlug } from '../data/servicesData';
import { guideCatalog, guidePath } from '../data/guideCatalog';
import { specializedServiceCatalog } from '../data/specializedServiceCatalog';
import { serviceAreaGroups } from '../data/localServiceAreas';
import { frenchHomeTitle, frenchHomeDescription, homeLocales } from '../data/homeLocales';
import {
  buildFaqSchema,
  buildOrganizationSchema,
  buildWebPageSchema,
  buildWebsiteSchema
} from '../seo/schemas';

const homeFaqs = [
  { q: 'Que faut-il indiquer pour un devis de nettoyage à Casablanca ?', a: 'Indiquez le type de nettoyage, la surface, son état, l’accès et la fréquence souhaitée. Ajoutez si possible quelques photos et précisez les pièces ou les tâches prioritaires.' },
  { q: 'Comment obtenir un devis de nettoyage ?', a: 'Indiquez votre quartier ou votre commune, le type de local, la surface, les tâches prioritaires et la date souhaitée. Ajoutez des photos si des taches, des résidus de chantier ou des vitrages difficiles d’accès doivent être évalués.' },
  { q: 'Comment trouver une société de nettoyage près de chez moi ?', a: 'Vérifiez d’abord si le prestataire intervient dans votre quartier ou votre commune. Demandez-lui de détailler les surfaces à traiter, la fréquence, les produits prévus et la personne à contacter pour le suivi.' },
  { q: 'Puis-je demander un nettoyage urgent à Casablanca ?', a: 'Appelez EMAS avec l’adresse, la nature de l’intervention et l’heure limite. Nous vous indiquons les créneaux disponibles selon votre secteur et le matériel nécessaire.' },
  { q: 'Proposez-vous un contrat d’entretien pour les entreprises ?', a: 'Nous préparons des contrats de nettoyage pour les bureaux, commerces et parties communes, avec une fréquence par zone. Précisez vos jours d’ouverture, le nombre de locaux et si le passage doit avoir lieu hors des heures de travail.' },
  { q: 'Intervenez-vous pour les particuliers et les chantiers ?', a: 'Vous pouvez demander un ménage à domicile, un nettoyage en profondeur, un lavage de vitres ou une remise en état après travaux. Pour un chantier, précisez la date de livraison et les surfaces fragiles à protéger.' }
];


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
  const phoneDigits = (content.phone || '').replace(/[^\d+]/g, '');
  const whatsappDigits = (content.phone || '').replace(/\D/g, '');
  const heroImage = content?.hero?.backgroundImage || 'hero.webp';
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
      <Seo
        title={frenchHomeTitle}
        description={frenchHomeDescription}
        path="/"
        image="/hero.webp"
        alternates={homeLocales}
        structuredData={[
          buildOrganizationSchema(content),
          buildWebsiteSchema(),
          buildWebPageSchema({
            name: frenchHomeTitle,
            path: '/',
            description: frenchHomeDescription
          }),
          buildFaqSchema(homeFaqs)
        ]}
      />
      <main>
      <section className="hero-section">
        <picture>
          <source media="(max-width: 767.98px)" srcSet={heroBgIndex === 0 ? mobileHeroImage : activeHeroImage.src} />
          <img src={activeHeroImage.src} alt={activeHeroImage.alt} className="hero-background" width="1600" height="901" loading="eager" decoding="sync" fetchPriority="high" />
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
            <Link className="btn btn-sm btn-outline-light mb-3" to={homeLocales['ar-MA']} lang="ar-MA" hrefLang="ar-MA">العربية</Link>
            <h1>{content.hero.title}</h1>
            <p>{content.hero.subtitle}</p>
            <div className="hero-urgency-note">
              <i className="bi bi-stars" />
              <span>Nettoyage Rapide - Devis et Planning Flexibles</span>
            </div>
            <div className="hero-actions-wrap">
              <a className="hero-action-btn hero-call-btn" href={`tel:${phoneDigits}`} onClick={() => trackConversion('call_hero')}>
                <i className="bi bi-telephone-fill" />
                <span>Appeler: 07 25 57 25 50</span>
              </a>
              <a className="hero-action-btn hero-wa-btn" href={`https://wa.me/${whatsappDigits}`} target="_blank" rel="noreferrer" onClick={() => trackConversion('whatsapp_hero')}>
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
              <Link to={CAR_WASH_PATH} className="btn btn-light">{CAR_WASH_TITLE}</Link>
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
            <h2 className="section-title">Services de nettoyage à Casablanca</h2>
            <p className="section-copy mx-auto" style={{ maxWidth: '680px' }}>
              Ménage à domicile, entretien de bureaux et commerces, nettoyage industriel et remise en état après travaux. Choisissez un nettoyage ponctuel ou un contrat d’entretien selon votre site.
            </p>
          </div>

          <div className="row g-4 mt-2">
            <CarWashServiceCard />
            {content.services.filter((service) => getServiceSlug(service) !== CAR_WASH_SLUG).map((service, idx) => (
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
              Découvrir tous nos services
            </Link>
          </div>
        </div>
      </section>

      <IndicativePricingTable heading="Quels sont les tarifs indicatifs du nettoyage à Casablanca ?" services={[
        getServiceBySlug('grand-menage'),
        getServiceBySlug('nettoyage-fin-de-chantier'),
        getServiceBySlug('nettoyage-de-bureaux'),
        ...specializedServiceCatalog
      ]} />

      <section className="section home-about-premium">
        <div className="container">
          <h2 className="section-title">Votre entreprise de nettoyage et d’entretien</h2>
          <p className="home-about-lead text-center">
            EMAS Nettoyage accompagne les particuliers, les syndics et les entreprises à Casablanca. Pour un logement, un commerce, un entrepôt ou plusieurs sites, le devis précise les surfaces, les tâches, la fréquence de passage et les conditions d’accès.
            Pour une demande ailleurs au Maroc, indiquez votre ville afin de confirmer la disponibilité.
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
                  width="768"
                  height="512"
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
            <div
              className="col-lg-7">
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
            </div>

            <div
              className="col-lg-5">
              <div className="ops-photo-grid">
                <div className="ops-photo-main">
                  <img
                    {...responsiveImage('7.webp', '', '(max-width: 576px) 92vw, 300px')}
                    alt="Equipe EMAS Nettoyage avec aspirateur professionnel"
                    width="1200"
                    height="1600"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="ops-photo-small ops-photo-small-top">
                  <img
                    {...responsiveImage('1.webp', '', '(max-width: 576px) 45vw, 240px')}
                    alt="Nettoyage soigne d une cuisine"
                    width="1280"
                    height="576"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="ops-photo-small ops-photo-small-bottom">
                  <img
                    {...responsiveImage('6.webp', '', '(max-width: 576px) 45vw, 240px')}
                    alt="Desinfection professionnelle des surfaces"
                    width="720"
                    height="989"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="ops-photo-badge">
                  <span className="d-block">Controle Qualite</span>
                  <strong>7j/7</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section stats-band">
        <div className="container">
          <div className="stats-header text-center mb-4">
            <h2 className="section-title text-white mb-2">EMAS Nettoyage en Chiffres</h2>
            <p className="stats-subtitle mb-0">Des indicateurs qui montrent le volume d’interventions, la qualité des équipes et la satisfaction client.</p>
          </div>
          <div className="row g-4">
            {content.stats.map((item, index) => {
              const label = String(item.label || '');
              const value = label.toLowerCase().includes('service disponible') ? '7j/7' : item.value;
              return (
                <div className="col-6 col-lg-3" key={item.label}>
                  <div className="stat-card text-center h-100">
                    <div className="stat-icon-badge"><i className={getStatIcon(label, index)} /></div>
                    <div className="stat-value">{value}</div>
                    <div className="stat-label">{item.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>



      <section className="section reviews-creative-section">
        <div className="container">
          <h2 className="section-title">Témoignages clients</h2>
          <p className="reviews-subtitle">
            <a href="https://www.google.com/maps/search/?api=1&amp;query=EMAS%20Nettoyage%20Casablanca" target="_blank" rel="noreferrer">
              Rechercher les avis EMAS sur Google Maps
            </a>
          </p>
          {featuredReview && (
            <div className="reviews-studio mt-4">
              <article
                className="review-feature-card">
                <div className="review-feature-top">
                  <div className="review-person-pill">
                    <div>
                      <h3 className="review-name h6">{featuredReview.name}</h3>
                      <span>{featuredReview.role}</span>
                    </div>
                  </div>
                </div>

                <p className="review-feature-text">"{featuredReview.text}"</p>

              </article>

              <div className="reviews-side-stack">
                {compactReviews.map((person) => (
                  <article
                    className="review-note-card"
                    key={person.name}>
                    <div className="review-note-top">
                      <div>
                        <h3 className="review-name h6">{person.name}</h3>
                        <span>{person.role}</span>
                      </div>
                      <i className="bi bi-quote review-note-quote" />
                    </div>
                    <p>"{person.text}"</p>
                  </article>
                ))}
              </div>

              <div
                className="reviews-quality-strip">
                <span><i className="bi bi-stars" /> Propreté</span>
                <span><i className="bi bi-clock-history" /> Ponctualité</span>
                <span><i className="bi bi-shield-check" /> Discrétion</span>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section light-area">
        <div className="container">
          <h2 className="section-title">Devis et disponibilité du nettoyage</h2>
          <div className="row g-3 mt-2">
            <div className="col-md-6">
              {leftFaqs.map((item, idx) => (
                <details className="faq-item faq-clickable mb-3" key={item.q} open={idx === 0}>
                  <summary className="faq-toggle"><span>{item.q}</span></summary>
                  <p className="faq-answer">{item.a}</p>
                </details>
              ))}
            </div>
            <div className="col-md-6">
              {rightFaqs.map((item) => (
                <details className="faq-item faq-clickable mb-3" key={item.q}>
                  <summary className="faq-toggle"><span>{item.q}</span></summary>
                  <p className="faq-answer">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section silo-zone-section" aria-labelledby="home-areas-heading">
        <div className="container">
          <h2 className="section-title" id="home-areas-heading">Nos zones d’intervention</h2>
          <p className="text-center">Choisissez une zone pour consulter les prestations et demander un devis.</p>
          <div className="row g-3 mt-3">
            {serviceAreaGroups.map(({ label, areas }) => (
              <div className="col-md-6 col-lg-4" key={label}>
                <div className="silo-zone-group h-100">
                  <h3 className="h6 fw-bold">{label}</h3>
                  <ul className="silo-link-grid">
                    {areas.map(({ slug, name }) => <li key={slug}><Link to={`/zones/${slug}`}>{name}</Link></li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ChantiersSection />

      <section className="container py-5">
        <h2 className="h3 fw-bold text-primary">Guides pour choisir et préparer votre nettoyage</h2>
        <ul className="silo-link-grid">
          {guideCatalog.map(({ slug, title }) => (
            <li key={slug}><Link to={guidePath(slug)}>{title}</Link></li>
          ))}
        </ul>
        <Link to="/blog">Consulter tous les guides</Link>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Nettoyage Événementiel et Professionnel</h2>
          <div className="row g-4 mt-2">
            <div className="col-md-4"><div className="partner-card h-100"><h3 className="h5">Congrès et salons</h3><p>Équipe de nettoyage avant ouverture, pendant l’événement et après fermeture.</p></div></div>
            <div className="col-md-4"><div className="partner-card h-100"><h3 className="h5">Événements sportifs et culturels</h3><p>Gestion des déchets, entretien des sanitaires et des zones publiques, et remise en état des lieux.</p></div></div>
            <div className="col-md-4"><div className="partner-card h-100"><h3 className="h5">Chantiers et sites professionnels</h3><p>Nettoyage technique, poussière fine, vitres, sols et préparation avant livraison.</p></div></div>
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="container text-center">
          <h2>Contacter EMAS Nettoyage à Casablanca</h2>
          <p className="mb-4">Demandez un devis pour votre logement, vos bureaux ou votre chantier.</p>
          <Link to="/contact" className="btn btn-emergency">
            Demander un Devis
          </Link>
        </div>
      </section>
      </div>
      </main>
    </>
  );
}

export default HomePage;
