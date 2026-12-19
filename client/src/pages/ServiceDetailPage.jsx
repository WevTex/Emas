import { CAR_WASH_PATH } from '../data/carWashService';
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getServiceBySlug, detailedServices } from '../data/servicesData';
import { serviceLocales } from '../data/serviceLocales';
import Seo from '../components/Seo';
import { guideCatalog, guidePath } from '../data/guideCatalog';
import IndicativePricingTable from '../components/IndicativePricingTable';
import { Breadcrumbs, InterventionSteps, LocalFaq, QuoteActions } from '../components/LocalPageSections';
import ServiceAreaLinks from '../components/ServiceAreaLinks';
import { localAreas, localServicePath, serviceAreaGroups } from '../data/localServiceAreas';
import { localServiceProfiles } from '../data/localServiceProfiles';
import { serviceEditorial } from '../data/serviceEditorial';
import NotFoundPage from './NotFoundPage';
import { optimizedPhoto, responsiveImage } from '../utils/resolveMediaPath';
import { quoteRates } from '../data/quoteEstimates';
import { optimizeServiceSeoTitle } from '../seo/localDescription';
import { contactLinks, QUOTE_PHONE, quoteMessage, trackConversion } from '../utils/contactLinks';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  buildServiceSchema,
  buildWebPageSchema
} from '../seo/schemas';

function ServiceDetailContent({ slug }) {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [selectedArea, setSelectedArea] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const service = getServiceBySlug(slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const localProfile = localServiceProfiles[service.slug];
  const serviceLabel = localProfile?.label ?? service.title;
  const editorial = serviceEditorial[slug];
  const { whatsapp } = contactLinks(QUOTE_PHONE);
  const whatsappUrl = whatsapp(quoteMessage(undefined, serviceLabel));
  const quoteAreaGroups = localProfile
    ? serviceAreaGroups.map(({ label, areas }) => ({ label, names: areas.map(({ name }) => name) }))
    : service.quoteGuidance.areas;
  const selectedLocalArea = localProfile && localAreas.find(({ name }) => name === selectedArea);

  const openQuickBook = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    window.dispatchEvent(
      new CustomEvent('cmpf-open-book-panel', {
        detail: {
          service: service.title,
          area: selectedLocalArea?.group === 'pays' ? 'Maroc (ville et adresse à préciser)' : selectedArea
        }
      })
    );
  };

  const otherServices = service.relatedServiceSlugs
    ? service.relatedServiceSlugs.map(getServiceBySlug).filter(Boolean)
    : detailedServices.filter((item) => item.slug !== service.slug);
  const servicePath = `/services/${service.slug}`;
  const alternates = serviceLocales[service.slug];
  const breadcrumbs = [
    { name: 'Accueil', path: '/' },
    { name: 'Casablanca', path: '/zones/casablanca' },
    { name: serviceLabel, path: servicePath }
  ];
  const faqs = [{
    q: `Un créneau rapide est-il possible à Casablanca pour « ${serviceLabel} » ?`,
    a: `Appelez avec l’adresse, les horaires et l’échéance. Pour préparer cette prestation, indiquez aussi les éléments suivants : ${localProfile.quote[0].toLocaleLowerCase('fr')}. EMAS vérifie les accès, le matériel et le premier créneau disponible.`
  }, ...service.faqs.slice(0, 3), ...(editorial?.faq ? [editorial.faq] : [])];
  const steps = service.process.slice(0, 3).map((step, index) =>
    index === 2 && service.process.length > 3
      ? { ...step, desc: `${step.desc} ${service.process[3].desc}` }
      : step
  );

  const prevImage = () => {
    setActiveImgIndex((prev) => (prev - 1 + service.images.length) % service.images.length);
  };

  const nextImage = () => {
    setActiveImgIndex((prev) => (prev + 1) % service.images.length);
  };

  return (
    <main className="service-detail-wrapper">
      <Seo
        title={optimizeServiceSeoTitle(localProfile?.label || service.seoTitle, quoteRates[service.slug]?.minimum, true)}
        description={service.seoDescription}
        path={servicePath}
        keywords={service.seoKeywords || `${service.title}, ${service.title} Casablanca, ${service.title} Maroc, EMAS Nettoyage`}
        alternates={alternates}
        image={optimizedPhoto(service.images[0])}
        structuredData={[
          buildOrganizationSchema(),
          buildWebPageSchema({
            name: service.title,
            path: `/services/${service.slug}`,
            description: service.seoDescription
          }),
          buildBreadcrumbSchema(breadcrumbs),
          buildServiceSchema({
            name: service.title,
            description: service.seoDescription,
            path: `/services/${service.slug}`,
            image: optimizedPhoto(service.images[0]),
            serviceType: service.title,
            serviceSlug: service.slug
          }),
          buildFaqSchema(faqs)
        ]}
      />

      {/* Hero Header */}
      <section className="service-detail-hero">
        <div className="container">
          <Breadcrumbs items={breadcrumbs} />
          {alternates && (
            <Link className="btn btn-sm btn-outline-primary mb-3" to={alternates['ar-MA']} lang="ar-MA" hrefLang="ar-MA">
              العربية
            </Link>
          )}

          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span className="badge service-hero-badge mb-3">
                <i className={`bi ${service.icon} me-1`} /> {service.badge}
              </span>
              <h1 className="service-hero-title mb-3">{service.heroTitle}</h1>
              <p className="service-hero-desc mb-4" data-editorial="intro">{service.shortDescription}</p>

              {/* Action buttons */}
              <div className="service-hero-actions d-flex flex-wrap gap-2 mb-4">
                <button
                  type="button"
                  onClick={openQuickBook}
                  className="btn btn-emergency btn-lg px-4 py-3 fw-bold rounded-pill shadow-sm"
                >
                  <i className="bi bi-file-earmark-text-fill me-2" />
                  Demander un Devis Gratuit
                </button>
                <QuoteActions service={serviceLabel} dark />
              </div>

              {/* Key Highlights */}
              <div className="service-highlights-grid">
                {service.highlights.map((highlight, idx) => (
                  <div key={idx} className="service-highlight-chip">
                    <i className="bi bi-check-circle-fill text-success me-2" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Main Interactive Image Showcase */}
            <div className="col-lg-5">
              <div className="service-detail-gallery-card">
                <div className="service-detail-img-container">
                  <img
                    {...responsiveImage(service.images[activeImgIndex] || service.images[0], '', '(max-width: 991px) 92vw, 460px')}
                    alt={`${service.title} - Photo ${activeImgIndex + 1}`}
                    className="service-detail-main-img"
                    width="800"
                    height="600"
                    loading="eager"
                    fetchPriority="high"
                    decoding="sync"
                  />
                  <div className="service-detail-badge-count">
                    {activeImgIndex + 1} / {service.images.length} Photos
                  </div>

                  {/* Left / Right Carousel Controls */}
                  <button
                    type="button"
                    className="service-gallery-nav service-gallery-prev"
                    onClick={prevImage}
                    aria-label="Photo précédente"
                  >
                    <i className="bi bi-chevron-left" />
                  </button>
                  <button
                    type="button"
                    className="service-gallery-nav service-gallery-next"
                    onClick={nextImage}
                    aria-label="Photo suivante"
                  >
                    <i className="bi bi-chevron-right" />
                  </button>
                </div>

                {/* Thumbnails row */}
                <div className="service-detail-thumbs">
                  {service.images.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`service-thumb-btn ${i === activeImgIndex ? 'active' : ''}`}
                      onClick={() => setActiveImgIndex(i)}
                      aria-label={`Afficher la photo ${i + 1}`}
                    >
                      <img src={responsiveImage(img).src} alt={`${service.title} – aperçu ${i + 1}`} width="80" height="60" loading="lazy" decoding="async" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Overview */}
      {['canapes-tapis-moquettes', 'nettoyage-de-bureaux'].includes(service.slug) && (
        <aside className="container pt-4">
          <Link to={CAR_WASH_PATH}>
            {service.slug === 'canapes-tapis-moquettes'
              ? 'Découvrir le pressing auto à domicile par injection-extraction'
              : 'Organiser le lavage de voitures et de flottes sur votre parking'}
          </Link>
        </aside>
      )}

      <section className="section bg-white py-5">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-8">
              <span className="badge px-3 py-2 rounded-pill mb-2" style={{ background: '#e1f2ff', color: '#04508d', fontWeight: 700 }}>
                EXCELLENCE & SAVOIR-FAIRE
              </span>
              <h2 className="section-title text-start mb-3">En Savoir Plus sur Notre Prestation de {service.title}</h2>
              <div className="service-long-description" data-editorial="services">
                <p className="lead" style={{ color: '#2d3748', lineHeight: 1.8 }}>
                  {service.detailedOverview}
                </p>
                {[...(service.overviewSections ?? []), ...(editorial?.sections ?? [])].map(({ title, text }) => (
                  <div key={title} className="mt-4">
                    <h3 className="h5 fw-bold">{title}</h3>
                    <p>{text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-4">
              <div className="service-quote-box p-4 rounded-4 shadow-sm text-center" style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e6f4fe 100%)', border: '1.5px solid #bae3ff' }}>
                <i className="bi bi-file-earmark-text text-primary" style={{ fontSize: '3rem' }} />
                <h3 className="h4 fw-bold mt-2 mb-2" style={{ color: '#04508d' }}>{service.quoteGuidance.title}</h3>
                <p className="small text-muted mb-4" data-editorial="quote">
                  {service.quoteGuidance.description}
                </p>
                {quoteAreaGroups && (
                  <div className="text-start mb-3">
                    <label className="form-label fw-semibold" htmlFor="service-quote-area">Quartier ou commune</label>
                    <select
                      id="service-quote-area"
                      className="form-select"
                      value={selectedArea}
                      onChange={(event) => setSelectedArea(event.target.value)}
                    >
                      <option value="">Autre secteur ou à préciser</option>
                      {quoteAreaGroups.map(({ label, names }) => (
                        <optgroup key={label} label={label}>
                          {names.map((name) => <option key={name} value={name}>{name}</option>)}
                        </optgroup>
                      ))}
                    </select>
                    {selectedLocalArea && (
                      <Link className="d-inline-block mt-2 small" to={localServicePath(service.slug, selectedLocalArea.slug)}>
                        Voir la fiche pour {selectedLocalArea.name}
                      </Link>
                    )}
                  </div>
                )}
                <button
                  type="button"
                  onClick={openQuickBook}
                  className="btn btn-emergency w-100 py-2 fw-bold rounded-pill"
                >
                  Demander Mon Devis
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Checklist - Ce que comprend notre prestation */}
      <section className="section py-5" style={{ background: '#f8fafc' }} data-editorial="checklist">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge px-3 py-2 rounded-pill mb-2" style={{ background: '#e1f2ff', color: '#04508d', fontWeight: 700 }}>
              DÉTAILS DES OPÉRATIONS
            </span>
            <h2 className="section-title">Ce Que Comprend Notre Prestation</h2>
          </div>

          <div className="row g-4">
            {service.checklist.map((item, idx) => (
              <div className="col-md-6 col-lg-4" key={idx}>
                <div className="service-checklist-card h-100">
                  <div className="checklist-icon-wrap">
                    <i className="bi bi-check2-circle" />
                  </div>
                  <div>
                    <h3 className="checklist-title h5 mb-2">{item.title}</h3>
                    <p className="checklist-desc mb-0">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment used */}
      <section className="section bg-white py-5" data-editorial="standards">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge px-3 py-2 rounded-pill mb-2" style={{ background: '#e1f2ff', color: '#04508d', fontWeight: 700 }}>
              TECHNOLOGIE PROFESSIONNELLE
            </span>
            <h2 className="section-title">Nos Équipements & Matériel Dédié</h2>
            <p className="section-copy mx-auto" style={{ maxWidth: '650px' }}>
              {editorial?.standards ?? 'Nous choisissons le matériel selon le support et les contraintes du site. Un essai localisé aide à protéger les finitions fragiles, à doser les produits et à limiter l’eau utilisée. Signalez les traitements déjà appliqués, les consignes du fabricant et les zones qui doivent rester ouvertes pendant le nettoyage.'}
            </p>
          </div>

          <div className="row g-4">
            {service.equipment.map((eq, idx) => (
              <div className="col-md-6 col-lg-3" key={idx}>
                <div className="service-equipment-card h-100 text-center">
                  <div className="equipment-icon-bubble mx-auto mb-3">
                    <i className="bi bi-tools" />
                  </div>
                  <h3 className="h5 fw-bold mb-2" style={{ color: '#04508d' }}>{eq.name}</h3>
                  <p className="small text-muted mb-0">{eq.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <InterventionSteps title="Notre intervention en trois étapes" steps={steps} />
      <IndicativePricingTable heading={`Quels sont les tarifs indicatifs pour « ${serviceLabel} » à Casablanca ?`} services={[service]} individual />
      <LocalFaq title={`Questions sur la prestation « ${serviceLabel} »`} items={faqs} />
      {guideCatalog.filter((guide) => guide.service === service.slug).map((guide) => (
        <section className="container pb-4" key={guide.slug}>
          <h2 className="h5 fw-bold text-primary">Pour préparer votre demande</h2>
          <Link to={guidePath(guide.slug)}>{guide.title}</Link>
        </section>
      ))}

      {/* CTA Box */}
      <section className="section cta-band text-center text-white py-5">
        <div className="container">
          <h2 className="fw-bold mb-3">Besoin d'un devis rapide pour {service.title} ?</h2>
          <p className="lead mb-4 mx-auto" style={{ maxWidth: '650px' }}>
            Contactez EMAS Nettoyage avec votre adresse et l’échéance souhaitée pour vérifier les créneaux et recevoir un devis sans engagement.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <button
              type="button"
              onClick={openQuickBook}
              className="btn btn-light btn-lg px-5 py-3 fw-bold rounded-pill shadow"
              style={{ color: '#04508d' }}
            >
              <i className="bi bi-calendar-check me-2" />
              Réserver / Demander un Devis
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-success btn-lg px-4 py-3 fw-bold rounded-pill shadow"
              onClick={() => trackConversion('whatsapp_service_detail')}
            >
              <i className="bi bi-whatsapp me-2" />
              WhatsApp Direct: 07 25 57 25 50
            </a>
          </div>
        </div>
      </section>

      {localProfile && <ServiceAreaLinks serviceSlug={service.slug} />}

      {/* Internal Linking: Other Services */}
      <section className="section py-5" style={{ background: '#f8fafc' }}>
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-4 flex-wrap gap-2">
            <div>
              <span className="badge px-3 py-2 rounded-pill mb-2" style={{ background: '#e1f2ff', color: '#04508d', fontWeight: 700 }}>
                DÉCOUVREZ AUSSI
              </span>
              <h2 className="h3 fw-bold mb-0" style={{ color: '#04508d' }}>Nos autres prestations de nettoyage</h2>
            </div>
            <Link to="/services" className="btn btn-outline-primary rounded-pill fw-bold">
              Tous les services <i className="bi bi-arrow-right ms-1" />
            </Link>
          </div>

          <div className="row g-4">
            {otherServices.slice(0, 3).map((item) => (
              <div className="col-md-4" key={item.slug}>
                <div className="other-service-card h-100 bg-white rounded-4 overflow-hidden shadow-sm border">
                  <div className="other-service-img-wrap" style={{ height: '180px', overflow: 'hidden' }}>
                    <img
                      {...responsiveImage(item.images[0], '', '(max-width: 767px) 92vw, 380px')}
                      alt={item.title}
                      width="400"
                      height="300"
                      loading="lazy"
                      decoding="async"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="m-0">
                      <Link
                        to={`/services/${item.slug}`}
                        className="home-service-title"
                      >
                        <span>{item.title}</span>
                        <i className="bi bi-arrow-right" aria-hidden="true" />
                      </Link>
                    </h3>
                    <p className="small text-muted mb-0">{item.shortDescription}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function ServiceDetailPage() {
  const { slug } = useParams();
  return <ServiceDetailContent key={slug} slug={slug} />;
}

export default ServiceDetailPage;
