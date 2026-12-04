import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import ServiceAreaLinks, { AreaLinks } from '../components/ServiceAreaLinks';
import { useSiteData } from '../context/SiteDataContext';
import { localAreaGroups, localAreas, localServicePath } from '../data/localServiceAreas';
import { localServicePhotos } from '../data/localServicePhotos';
import { localAdviceOverrides, localServiceProfiles } from '../data/localServiceProfiles';
import { detailedServices, getServiceBySlug } from '../data/servicesData';
import { buildBreadcrumbSchema, buildServiceSchema, buildWebPageSchema } from '../seo/schemas';
import { responsiveImage } from '../utils/resolveMediaPath';
import NotFoundPage from './NotFoundPage';

const communeGroups = ['ville', 'littoral', 'peripherie'];
const areaPhrases = {
  maroc: 'au Maroc',
  cfc: 'à Casa Finance City (CFC)',
  'centre-ville': 'au centre-ville de Casablanca',
  oasis: 'dans le quartier de l’Oasis',
  oulfa: 'dans le quartier d’Oulfa',
  'marina-casablanca': 'à la Marina de Casablanca',
  'technopark-casablanca': 'au Technopark Casablanca'
};

const photoPath = (file) => file.startsWith('/') ? file : `/services/${file}.webp`;

function LocalServicePage() {
  const { slug, areaSlug } = useParams();
  const { content } = useSiteData();
  const service = getServiceBySlug(slug);
  const area = localAreas.find((item) => item.slug === areaSlug);
  const profile = localServiceProfiles[slug];

  if (!service || !area || !profile) {
    return <NotFoundPage />;
  }

  const path = localServicePath(service.slug, area.slug);
  const areaPhrase = areaPhrases[area.slug] ?? `à ${area.name}`;
  const name = `${profile.label} ${areaPhrase}`;
  const description = `${profile.searchSummary} ${areaPhrase}. Préparez votre devis EMAS selon l’accès et les surfaces à traiter.`;
  const breadcrumbs = [
    { name: 'Accueil', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.title, path: `/services/${service.slug}` },
    { name: area.name, path }
  ];
  const countryPage = area.group === 'pays';
  const isOverview = countryPage || area.group === 'ville';
  const nearby = localAreas.filter((item) =>
    item.group === 'ville' || (item.group === area.group && item !== area)
  );
  const related = (service.relatedServiceSlugs ?? detailedServices.map((item) => item.slug))
    .filter((item) => item !== service.slug && localServiceProfiles[item])
    .slice(0, 3);
  const advice = localAdviceOverrides[slug]?.[areaSlug] ?? profile.advice[area.setting];
  const [[heroFile, heroAlt], ...gallery] = localServicePhotos[slug];
  const heroImage = photoPath(heroFile);
  const phone = content.phone || '+212 725 57 25 50';
  const telephone = phone.replace(/[^\d+]/g, '');
  const whatsapp = telephone.replace(/^\+|^00/, '').replace(/^0(?=\d{9}$)/, '212');
  const whatsappMessage = encodeURIComponent(`Bonjour EMAS, je souhaite un devis pour ${name}. Mon adresse est : `);

  const openQuote = (event) => {
    event.preventDefault();
    window.dispatchEvent(new CustomEvent('cmpf-open-book-panel', {
      detail: { service: service.title, area: countryPage ? 'Maroc (ville et adresse à préciser)' : area.name }
    }));
  };

  return (
    <div className="service-detail-wrapper">
      <Seo
        title={name}
        path={path}
        description={description}
        image={heroImage}
        structuredData={[
          buildWebPageSchema({ name, path, description }),
          buildBreadcrumbSchema(breadcrumbs),
          buildServiceSchema({
            name,
            path,
            description,
            image: heroImage,
            serviceType: profile.label,
            servedAreas: [{
              '@type': countryPage ? 'Country' : communeGroups.includes(area.group) ? 'AdministrativeArea' : 'Place',
              name: area.name
            }]
          })
        ]}
      />

      <section className="service-detail-hero local-service-hero">
        <div className="container">
          <nav aria-label="Fil d’Ariane" className="service-breadcrumb mb-3">
            <ol className="breadcrumb mb-0">
              {breadcrumbs.slice(0, -1).map((crumb) => (
                <li key={crumb.path} className="breadcrumb-item"><Link to={crumb.path}>{crumb.name}</Link></li>
              ))}
              <li className="breadcrumb-item active" aria-current="page">{area.name}</li>
            </ol>
          </nav>
          <div className="row align-items-center g-4 g-xl-5">
            <div className="col-lg-7">
              <h1 className="service-hero-title mb-3">{name}</h1>
              <p className="service-hero-desc mb-4">{profile.intro}</p>
              <div className="local-service-actions">
                <Link to="/contact" className="btn btn-light fw-bold" onClick={openQuote}>
                  <i className="bi bi-clipboard-check" aria-hidden="true" />
                  Demander un devis
                </Link>
                <a href={`tel:${telephone}`} className="btn btn-outline-light fw-semibold">
                  <i className="bi bi-telephone-fill" aria-hidden="true" />
                  Appeler <bdi>{phone}</bdi>
                </a>
                <a
                  href={`https://wa.me/${whatsapp}?text=${whatsappMessage}`}
                  className="btn btn-outline-light fw-semibold"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="bi bi-whatsapp" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
            <div className="col-lg-5">
              <img
                {...responsiveImage(heroImage, '', '(max-width: 991px) 94vw, (max-width: 1399px) 450px, 500px')}
                className="local-service-photo local-service-photo-hero"
                alt={heroAlt}
                width="600"
                height="450"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section py-5 bg-white" aria-labelledby="local-planning-heading">
        <div className="container">
          <div className="row g-4 align-items-start">
            <div className="col-lg-7">
              <h2 className="h3 fw-bold text-primary" id="local-planning-heading">Préparer l’intervention {areaPhrase}</h2>
              {!countryPage && <p className="mb-2">Dans le secteur, indiquez le type de site concerné parmi les {area.properties}, ou décrivez votre bâtiment.</p>}
              <p>{advice}</p>
              <h3 className="h5 fw-bold">Accès et organisation sur place</h3>
              <p className="mb-0">{area.access}</p>
            </div>
            <div className="col-lg-5">
              <div className="p-4 border rounded-4 bg-light">
                <h2 className="h4 fw-bold text-primary">Ce qu’il faut indiquer pour le devis</h2>
                <ul className="mb-3">
                  {profile.quote.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <p>EMAS confirme le périmètre, le tarif et la disponibilité après examen de l’adresse et de la demande.</p>
                <Link to="/contact" className="btn btn-primary rounded-pill fw-semibold" onClick={openQuote}>
                  Demander un devis {areaPhrase}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section py-5 bg-light" aria-labelledby="local-gallery-heading">
        <div className="container">
          <h2 className="h3 fw-bold text-primary mb-4" id="local-gallery-heading">La prestation en images</h2>
          <div className="row g-3 g-lg-4">
            {gallery.map(([file, alt]) => (
              <div className="col-6" key={file}>
                <img
                  {...responsiveImage(photoPath(file), '', '(max-width: 767px) 46vw, (max-width: 1399px) 530px, 630px')}
                  className="local-service-photo local-service-photo-gallery"
                  alt={alt}
                  width="600"
                  height="375"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {isOverview ? (
        <ServiceAreaLinks serviceSlug={service.slug} currentArea={area.slug} />
      ) : (
        <section className="section py-5 bg-light">
          <div className="container">
            <h2 className="h4 fw-bold text-primary">{localAreaGroups[area.group]}</h2>
            <p>Choisissez un autre secteur pour cette prestation.</p>
            <AreaLinks serviceSlug={service.slug} areas={nearby} />
          </div>
        </section>
      )}

      <section className="section py-5 bg-white">
        <div className="container">
          <h2 className="h4 fw-bold text-primary">Autres prestations {areaPhrase}</h2>
          <ul className="list-unstyled d-flex flex-wrap gap-3 mb-0">
            {related.map((relatedSlug) => (
              <li key={relatedSlug}>
                <Link to={localServicePath(relatedSlug, area.slug)}>{localServiceProfiles[relatedSlug].label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

export default LocalServicePage;
