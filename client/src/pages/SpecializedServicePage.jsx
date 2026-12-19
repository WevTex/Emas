import { Link } from 'react-router-dom';
import ChantiersSection from '../components/ChantiersSection';
import IndicativePricingTable from '../components/IndicativePricingTable';
import { Breadcrumbs, InterventionSteps, LocalFaq, QuoteActions } from '../components/LocalPageSections';
import Seo from '../components/Seo';
import { guideCatalog, guidePath } from '../data/guideCatalog';
import { localAreas } from '../data/localServiceAreas';
import { getServiceBySlug } from '../data/servicesData';
import { specializedServices } from '../data/specializedServices';
import { specializedServicePath } from '../data/specializedServiceCatalog';
import { buildBreadcrumbSchema, buildFaqSchema, buildOrganizationSchema, buildServiceSchema, buildWebPageSchema } from '../seo/schemas';
import { responsiveImage } from '../utils/resolveMediaPath';

export default function SpecializedServicePage({ slug }) {
  const service = specializedServices.find((entry) => entry.slug === slug);
  const path = specializedServicePath(service.slug);
  const heroImage = service.image || '/hero.webp';
  const breadcrumbs = [
    { name: 'Accueil', path: '/' },
    { name: 'Services de nettoyage', path: '/services' },
    { name: service.title, path }
  ];
  const areas = service.zoneSlugs.map((areaSlug) => localAreas.find((area) => area.slug === areaSlug)).filter(Boolean);
  const metadata = { name: service.heading, path, description: service.description };
  const steps = [
    { title: 'Repérage et inventaire', desc: 'Transmission des photos, accès et contraintes spécifiques pour confirmer les équipements et créneaux.' },
    { title: 'Intervention spécialisée', desc: `Mise en œuvre des machines et produits adaptés (${service.equipment}).` },
    { title: 'Contrôle final et restitution', desc: 'Vérification conjointe des zones traitées et validation des surfaces remises en service.' }
  ];

  const seoTitle = service.heading.length <= 60 ? service.heading : `${service.title} Casa`.slice(0, 60);

  return (
    <main>
      <Seo title={seoTitle} path={path} description={service.description} image={heroImage} structuredData={[
        buildOrganizationSchema(),
        buildWebPageSchema(metadata),
        buildBreadcrumbSchema(breadcrumbs),
        buildServiceSchema({ ...metadata, image: heroImage, serviceType: service.title, serviceSlug: service.slug }),
        buildFaqSchema(service.faqs)
      ]} />
      <section className="local-silo-hero">
        <div className="container">
          <Breadcrumbs items={breadcrumbs} light />
          <div className="row align-items-center g-4 g-xl-5">
            <div className="col-lg-7">
              <h1 className="mw-100">{service.heading}</h1>
              <p className="lead" data-service-copy>{service.intro}</p>
              <QuoteActions service={service.title} dark />
              <div className="d-flex flex-wrap gap-3 mt-3">
                <Link className="btn btn-outline-light btn-sm rounded-pill" to="/contact">
                  Demander un devis gratuit
                </Link>
                <Link className="btn btn-outline-light btn-sm rounded-pill" to="/services-entreprises">Offre Entreprises B2B</Link>
              </div>
            </div>
            <div className="col-lg-5">
              <img
                {...responsiveImage(heroImage, '', '(max-width: 991px) 94vw, 500px')}
                className="local-service-photo local-service-photo-hero"
                alt={service.imageAlt || service.heading}
                width="600"
                height="450"
                loading="eager"
                fetchPriority="high"
                decoding="sync"
              />
            </div>
          </div>
        </div>
      </section>
      <div className="container py-5">
        <div className="col-xl-9" data-service-copy>
          {service.sections.map(([heading, paragraphs]) => (
            <section className="mb-4" key={heading}>
              <h2 className="h4 fw-bold text-primary">{heading}</h2>
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
        </div>
      </div>
      <InterventionSteps title={`Déroulement de la prestation « ${service.title} »`} steps={steps} />
      <IndicativePricingTable heading={`Quels sont les tarifs indicatifs pour « ${service.title} » à Casablanca ?`} services={[service]} individual />
      <ChantiersSection area={areas[0]} nearbyAreas={areas.slice(1)} />
      <LocalFaq title={`Questions sur la prestation « ${service.title} »`} items={service.faqs} />
      <section className="container py-5">
        <h2 className="h4 fw-bold text-primary">Quartiers et communes desservis</h2>
        <ul className="silo-link-grid">
          {areas.map(({ slug: areaSlug, name }) => <li key={areaSlug}><Link to={`/zones/${areaSlug}`}>{name}</Link></li>)}
        </ul>
        <Link to="/zones">Toutes les zones d’intervention</Link>
        <h2 className="h4 fw-bold text-primary mt-4">Autres prestations et guides associés</h2>
        <ul className="silo-link-grid">
          {service.related.map((relSlug) => {
            const rel = getServiceBySlug(relSlug);
            return rel ? <li key={relSlug}><Link to={`/services/${relSlug}`}>{rel.title}</Link></li> : null;
          })}
          {guideCatalog.slice(0, 3).map((guide) => (
            <li key={guide.slug}><Link to={guidePath(guide.slug)}>{guide.title}</Link></li>
          ))}
        </ul>
      </section>
    </main>
  );
}
