import { CAR_WASH_IMAGE, CAR_WASH_PATH, CAR_WASH_TITLE } from '../data/carWashService';
import { Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import Seo from '../components/Seo';
import { Breadcrumbs, QuoteActions } from '../components/LocalPageSections';
import ServiceCardImage from '../components/ServiceCardImage';
import { buildBreadcrumbSchema, buildFaqSchema, buildOrganizationSchema, buildWebPageSchema } from '../seo/schemas';
import { getServiceSlug } from '../data/servicesData';
import { resolveMediaPath, responsiveImage } from '../utils/resolveMediaPath';
import { specializedServicePath, specializedServiceCatalog } from '../data/specializedServiceCatalog';

const faqs = [
  { q: 'Intervenez-vous 7j/7 ?', a: 'Oui, EMAS Nettoyage organise les passages selon vos contraintes, y compris tot le matin, le soir ou le week-end.' },
  { q: 'Proposez-vous un devis avant intervention ?', a: 'Oui, nous pouvons estimer par telephone ou WhatsApp, puis confirmer apres details ou visite si necessaire.' },
  { q: 'Pouvez-vous assurer un contrat regulier ?', a: 'Oui, nous mettons en place un planning d entretien pour bureaux, syndics, commerces et residences.' },
  { q: 'Apportez-vous le materiel et les produits ?', a: 'Oui, nos equipes peuvent venir avec les produits, machines et accessoires adaptes au type de surface.' }
];
const breadcrumbs = [{ name: 'Accueil', path: '/' }, { name: 'Services', path: '/services' }];

function ServicesPage() {
  const { content } = useSiteData();

  return (
    <main>
      <Seo
        title="Nos services de nettoyage au Maroc"
        description="Comparez les prestations EMAS : ménage à domicile, nettoyage de bureaux, fin de chantier, vitres, panneaux solaires, textiles et rénovation des sols."
        path="/services"
        image={content.hero.backgroundImage}
        keywords="femme de ménage, service nettoyage, nettoyage domicile, nettoyage bureaux, nettoyage fin de chantier, vitres, tapis, canapes, desinfection"
        structuredData={[
          buildOrganizationSchema(content),
          buildWebPageSchema({
            name: 'Services EMAS Nettoyage',
            path: '/services',
            description: 'Catalogue complet des services EMAS Nettoyage.'
          }),
          buildBreadcrumbSchema(breadcrumbs),
          buildFaqSchema(faqs)
        ]}
      />

      <section className="inner-hero">
        <div className="container">
          <Breadcrumbs items={breadcrumbs} />
          <h1>Services de nettoyage professionnel au Maroc</h1>
          <p>Des prestations propres, rapides et structurees pour domicile, entreprise, chantier et evenement.</p>
          <Link to="/zones" className="btn btn-outline-light fw-semibold">Choisir mon quartier ou ma commune</Link>
          <div className="mt-3"><QuoteActions dark /></div>
        </div>
      </section>

      <section className="section services-section py-5" id="services">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge px-3 py-2 rounded-pill mb-2" style={{ background: '#e1f2ff', color: '#04508d', fontWeight: 700, fontSize: '0.85rem' }}>
              <i className="bi bi-stars me-1" /> NOS PRESTATIONS PROFESSIONNELLES
            </span>
            <h2 className="section-title">Nos Services de Nettoyage</h2>
            <p className="section-copy mx-auto" style={{ maxWidth: '680px' }}>
              Trouvez une femme de ménage à domicile, une équipe pour la remise en état après travaux ou un service d’entretien régulier.
              Pour les commerces, immeubles et entrepôts, consultez nos <Link to="/services-entreprises">services de nettoyage pour entreprises</Link>.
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
            <div className="col-12 col-md-6 col-lg-4">
              <div className="home-service-card h-100">
                <div className="home-service-image-wrap">
                  <img className="home-service-img" src={resolveMediaPath(CAR_WASH_IMAGE)}
                    alt="Nettoyage d’un siège de voiture en tissu" width="1200" height="800" loading="lazy" decoding="async" />
                </div>
                <div className="home-service-body">
                  <h3 className="m-0">
                    <Link to={CAR_WASH_PATH} className="home-service-title">
                      <span>{CAR_WASH_TITLE}</span><i className="bi bi-arrow-right" aria-hidden="true" />
                    </Link>
                  </h3>
                  <p>Lavage intérieur et extérieur sur une place privée autorisée, avec nettoyage des sièges selon le textile.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: Nos Équipes & Femmes de Ménage */}
      <section className="showcase-section showcase-section-light">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <div className="showcase-img-mosaic">
                <img
                  {...responsiveImage('/equipe-menage.webp', '', '(max-width: 991px) 92vw, 540px')}
                  loading="lazy"
                  decoding="async"
                  alt="Équipe professionnelle et femmes de ménage EMAS Nettoyage"
                  width="1000"
                  height="667"
                  className="showcase-main-photo"
                />
                <div className="showcase-float-card">
                  <div className="showcase-float-icon">
                    <i className="bi bi-people-fill" />
                  </div>
                  <div>
                    <div className="h6 fw-bold mb-1" style={{ color: '#04508d' }}>100% Qualifiées & Déclarées</div>
                    <p className="small text-muted mb-0">Discrétion, rigueur et encadrement sur chaque mission.</p>
                  </div>
                </div>
              </div>
              <div className="showcase-sub-gallery">
                <div className="showcase-sub-img-wrap">
                  <img {...responsiveImage('/services/bureaux-3.webp', '', '(max-width: 576px) 45vw, 260px')} alt="Agents de nettoyage en intervention entreprise" width="736" height="981" loading="lazy" decoding="async" />
                  <div className="showcase-sub-caption">Entretien Soigné & Discret</div>
                </div>
                <div className="showcase-sub-img-wrap">
                  <img {...responsiveImage('/services/chantier-1.webp', '', '(max-width: 576px) 45vw, 260px')} alt="Femmes de ménage et équipe fin de chantier" width="1024" height="935" loading="lazy" decoding="async" />
                  <div className="showcase-sub-caption">Intervention en Équipe</div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <span className="badge px-3 py-2 rounded-pill mb-2" style={{ background: '#e1f2ff', color: '#04508d', fontWeight: 700 }}>
                <i className="bi bi-award-fill me-1" /> PERSONNEL DE CONFIANCE
              </span>
              <h2 className="section-title text-start mb-3">
                Des Équipes Qualifiées & des Femmes de Ménage Expérimentées
              </h2>
              <p className="section-copy mb-4">
                La réussite de notre travail repose sur des femmes et des hommes de confiance. 
                Nos femmes de ménage et agents de propreté sont formés aux exigences les plus rigoureuses 
                pour intervenir chez vous ou dans vos bureaux avec discrétion, respect et minutie.
              </p>

              <div className="row g-3">
                <div className="col-sm-6">
                  <div className="showcase-feature-box">
                    <div className="showcase-feature-icon">
                      <i className="bi bi-house-heart-fill" />
                    </div>
                    <div>
                      <h3 className="h6 fw-bold mb-1" style={{ color: '#04508d' }}>Femmes de Ménage Triées</h3>
                      <p className="small text-muted mb-0">Sélection rigoureuse, honnêteté et soin extrême des objets de valeur.</p>
                    </div>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="showcase-feature-box">
                    <div className="showcase-feature-icon">
                      <i className="bi bi-shield-lock-fill" />
                    </div>
                    <div>
                      <h3 className="h6 fw-bold mb-1" style={{ color: '#04508d' }}>Discrétion & Sécurité</h3>
                      <p className="small text-muted mb-0">Personnel en uniforme, déclaré et soumis à une charte de confidentialité.</p>
                    </div>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="showcase-feature-box">
                    <div className="showcase-feature-icon">
                      <i className="bi bi-person-check-fill" />
                    </div>
                    <div>
                      <h3 className="h6 fw-bold mb-1" style={{ color: '#04508d' }}>Supervision Continue</h3>
                      <p className="small text-muted mb-0">Un chef d'équipe contrôle les tâches réalisées avant validation finale.</p>
                    </div>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="showcase-feature-box">
                    <div className="showcase-feature-icon">
                      <i className="bi bi-calendar2-week-fill" />
                    </div>
                    <div>
                      <h3 className="h6 fw-bold mb-1" style={{ color: '#04508d' }}>Flexibilité 7j/7</h3>
                      <p className="small text-muted mb-0">Horaires sur mesure : passage unique, hebdomadaire ou contrat mensuel.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Matériel Professionnel & Machines de Pointe */}
      <section className="showcase-section showcase-section-white">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge px-3 py-2 rounded-pill mb-2" style={{ background: '#e1f2ff', color: '#04508d', fontWeight: 700 }}>
              <i className="bi bi-gear-fill me-1" /> MATÉRIEL & TECHNOLOGIE
            </span>
            <h2 className="section-title">Notre Parc de Matériel Professionnel & Produits Certifiés</h2>
            <p className="section-copy mx-auto" style={{ maxWidth: '680px' }}>
              Pour garantir une propreté en profondeur sans endommager vos installations, 
              nous utilisons des équipements industriels de grandes marques et des produits écologiques agréés.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="equipment-showcase-card">
                <div className="equipment-card-img-wrap">
                  <img {...responsiveImage('/services/sols-1.webp', '', '(max-width: 767px) 92vw, 280px')} alt="Monobrosse industrielle lustrage et décapage marbre" width="819" height="1024" loading="lazy" decoding="async" />
                  <span className="equipment-badge-overlay">Sols & Marbre</span>
                </div>
                <div className="equipment-card-content">
                  <h3 className="h5 fw-bold mb-2" style={{ color: '#04508d' }}>Monobrosses Industrielles</h3>
                  <p className="small text-muted mb-0">
                    Décapage puissant, lustrage et cristallisation thermo-chimique pour redonner au marbre et carrelage un éclat miroir durable.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="equipment-showcase-card">
                <div className="equipment-card-img-wrap">
                  <img {...responsiveImage('/services/canapes-1.webp', '', '(max-width: 767px) 92vw, 280px')} alt="Injecteur-extracteur nettoyage canapé et tapis" width="1024" height="810" loading="lazy" decoding="async" />
                  <span className="equipment-badge-overlay">Textiles & Meubles</span>
                </div>
                <div className="equipment-card-content">
                  <h3 className="h5 fw-bold mb-2" style={{ color: '#04508d' }}>Injecteurs-Extracteurs Kärcher</h3>
                  <p className="small text-muted mb-0">
                    Pulvérisation et extraction simultanée à haute pression éliminant taches rebelles, acariens et odeurs au cœur des fibres textiles.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="equipment-showcase-card">
                <div className="equipment-card-img-wrap">
                  <img {...responsiveImage('/services/vitres-1.webp', '', '(max-width: 767px) 92vw, 280px')} alt="Perche télescopique nettoyage vitres en hauteur" width="819" height="1024" loading="lazy" decoding="async" />
                  <span className="equipment-badge-overlay">Vitrerie Haute Précision</span>
                </div>
                <div className="equipment-card-content">
                  <h3 className="h5 fw-bold mb-2" style={{ color: '#04508d' }}>Perches Télescopiques Carbone</h3>
                  <p className="small text-muted mb-0">
                    Système de lavage à eau osmosée jusqu'à 15 mètres de hauteur assurant une finition 100% sans traces ni résidus de calcaire.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="equipment-showcase-card">
                <div className="equipment-card-img-wrap">
                  <img {...responsiveImage('/materiel-pro.webp', '', '(max-width: 767px) 92vw, 280px')} alt="Produits écologiques et aspirateurs HEPA" width="1000" height="1500" loading="lazy" decoding="async" />
                  <span className="equipment-badge-overlay">Hygiène & Santé</span>
                </div>
                <div className="equipment-card-content">
                  <h3 className="h5 fw-bold mb-2" style={{ color: '#04508d' }}>Aspirateurs HEPA & Produits Écolabel</h3>
                  <p className="small text-muted mb-0">
                    Filtration totale des particules de plâtre et poussières fines, alliée à des détergents écologiques sans risque pour enfants et animaux.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5" id="services-specialises">
        <h2 className="h3 fw-bold text-primary">Services de nettoyage spécialisés</h2>
        <div className="row g-3">
          {specializedServiceCatalog.map(({ slug, title, intro }) => (
            <div className="col-md-6" key={slug}>
              <div className="border rounded-4 p-3 h-100">
                <h3 className="h5"><Link to={specializedServicePath(slug)}>{title}</Link></h3>
                <p className="mb-0">{intro}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section light-area">
        <div className="container">
          <h2 className="section-title">Questions Fréquentes</h2>
          <div className="row g-3 mt-2">
            {faqs.map((item, idx) => (
              <div className="col-md-6" key={item.q}>
                <details className="faq-item faq-clickable h-100" open={idx === 0}>
                  <summary className="faq-toggle"><span>{item.q}</span></summary>
                  <p className="faq-answer">{item.a}</p>
                </details>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="container text-center">
          <h2>Besoin d’un service spécifique ?</h2>
          <p className="mb-4">Notre équipe vous oriente rapidement vers la prestation de nettoyage la plus adaptée.</p>
          <Link to="/contact" className="btn btn-emergency">
            Demander un Devis
          </Link>
        </div>
      </section>
    </main>
  );
}

export default ServicesPage;
