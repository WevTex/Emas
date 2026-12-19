import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import ChantiersSection from '../components/ChantiersSection';
import IndicativePricingTable from '../components/IndicativePricingTable';
import { Breadcrumbs, InterventionSteps, LocalFaq, NearbyZones, QuoteActions } from '../components/LocalPageSections';
import { guideCatalog, guidePath } from '../data/guideCatalog';
import { localAreaPhrase, localAreas, localServicePath } from '../data/localServiceAreas';
import { localServicePhotos } from '../data/localServicePhotos';
import { canonicalServicePath, isIndexableLocalCombo, localAdviceOverrides, localServiceProfiles } from '../data/localServiceProfiles';
import { detailedServices, getServiceBySlug } from '../data/servicesData';
import { describeZone, zoneBreadcrumbs, zoneFaqs } from '../data/zoneEditorial';
import { buildBreadcrumbSchema, buildFaqSchema, buildOrganizationSchema, buildServiceSchema, buildWebPageSchema } from '../seo/schemas';
import { buildLocalDescription, optimizeServiceSeoTitle } from '../seo/localDescription';
import { frenchServiceContent } from '../seo/serviceSemantics';
import { serviceSemantics } from '../data/serviceSemantics';
import { quoteRates } from '../data/quoteEstimates';
import { responsiveImage } from '../utils/resolveMediaPath';
import NotFoundPage from './NotFoundPage';

const communeGroups = ['ville', 'littoral', 'peripherie'];
const photoPath = (file) => file.startsWith('/') ? file : `/services/${file}.webp`;

function LocalServicePage() {
  const { slug, areaSlug } = useParams();
  const service = getServiceBySlug(slug);
  const area = localAreas.find((item) => item.slug === areaSlug);
  const profile = localServiceProfiles[slug];

  if (!service || !area || !profile) {
    return <NotFoundPage />;
  }

  const path = localServicePath(service.slug, area.slug);
  const indexable = isIndexableLocalCombo(service.slug, area);
  const canonicalPath = canonicalServicePath(service.slug, area.slug);
  const areaPhrase = localAreaPhrase(area);
  const name = `${profile.label} ${areaPhrase}`;
  const seoTitleBase = `${profile.shortLabel && name.length > 54 ? profile.shortLabel : profile.label} ${areaPhrase}`;
  const rawSeoTitle = seoTitleBase.length <= 60 ? seoTitleBase : `${profile.shortLabel ?? profile.label} à ${area.name}`.slice(0, 60);
  const details = describeZone(area);
  const semantic = frenchServiceContent(slug, area, details);
  const seoTitle = semantic?.metadata.title ?? optimizeServiceSeoTitle(rawSeoTitle, quoteRates[service.slug]?.minimum);
  const description = semantic?.metadata.description ?? buildLocalDescription(profile.searchSummary, areaPhrase);
  const breadcrumbs = [...zoneBreadcrumbs(area), { name: profile.label, path }];
  const faqs = semantic?.faqs ?? zoneFaqs(area, details, profile);
  const countryPage = area.group === 'pays';
  const related = (semantic ? Object.keys(serviceSemantics) : service.relatedServiceSlugs ?? detailedServices.map((item) => item.slug))
    .filter((item) => item !== service.slug && localServiceProfiles[item]);
  const advice = localAdviceOverrides[slug]?.[areaSlug] ?? profile.advice[area.setting];
  const [[heroFile, heroAlt], ...gallery] = localServicePhotos[slug];
  const heroImage = photoPath(heroFile);
  const matchingGuide = guideCatalog.find((g) => g.service === service.slug) || guideCatalog[0];
  const steps = [
    { title: 'Cadrer la demande et vérifier les accès', desc: `${service.process[0].desc} ${details.planning}` },
    { title: 'Préparer le site et réaliser le nettoyage', desc: service.process.slice(1, -1).map(({ desc }) => desc).join(' ') },
    { title: 'Contrôler les surfaces avant de rendre les lieux', desc: `${service.process.at(-1).desc} ${details.review}` }
  ];

  return (
    <main className="service-detail-wrapper">
      <Seo
        title={seoTitle}
        path={path}
        canonicalPath={canonicalPath}
        noindex={!indexable}
        description={description}
        image={heroImage}
        structuredData={[
          buildOrganizationSchema(),
          buildWebPageSchema({ name, path, description }),
          buildBreadcrumbSchema(breadcrumbs),
          buildFaqSchema(faqs),
          buildServiceSchema({
            name,
            path,
            description,
            image: heroImage,
            serviceType: profile.label,
            serviceSlug: service.slug,
            servedAreas: [{
              '@type': countryPage ? 'Country' : communeGroups.includes(area.group) ? 'AdministrativeArea' : 'Place',
              name: area.name,
              ...(countryPage || area.slug === 'casablanca'
                ? {}
                : {
                    containedInPlace: ['mohammedia', 'benslimane', 'mansouria', 'berrechid', 'settat'].includes(area.slug)
                      ? { '@type': 'AdministrativeArea', name: 'Casablanca-Settat' }
                      : { '@type': 'City', name: 'Casablanca' }
                  })
            }]
          })
        ]}
      />

      <section className="service-detail-hero local-service-hero">
        <div className="container">
          <Breadcrumbs items={breadcrumbs} />
          <div className="row align-items-center g-4 g-xl-5">
            <div className="col-lg-7">
              <h1 className="service-hero-title mb-3">{name}</h1>
              <div data-editorial="intro">
                <p className="service-hero-desc mb-3">{name}. {advice}</p>
              </div>
              <QuoteActions areaPhrase={areaPhrase} service={profile.label} dark />
            </div>
            <div className="col-lg-5">
              <img
                {...responsiveImage(heroImage, '', '(max-width: 991px) 94vw, (max-width: 1399px) 450px, 500px')}
                className="local-service-photo local-service-photo-hero"
                alt={`${heroAlt} ${areaPhrase}`}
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

      <section className="section py-5 bg-white" aria-labelledby="local-planning-heading" data-editorial="services">
        <div className="container">
          <div className="row g-4 align-items-start">
            <div className="col-lg-7">
              <h2 className="h3 fw-bold text-primary" id="local-planning-heading">Préparer {profile.label.toLowerCase()} {areaPhrase}</h2>
              <p>{semantic?.term.detail ?? profile.intro}</p>
              {semantic && <p>{semantic.context}</p>}
              <h3 className="h5 fw-bold">Contraintes du bâtiment et accès {areaPhrase}</h3>
              {!countryPage && <p>Pour les {area.properties}, précisez les surfaces à traiter et les espaces qui doivent rester accessibles.</p>}
              <p className="mb-0">{details.intro}</p>
              <h3 className="h5 fw-bold mt-4">{semantic?.term.variation ?? `Prestations et surfaces ${areaPhrase}`}</h3>
              <ul>
                {service.checklist.slice(0, 2).map(({ title, desc }) => <li key={title}><strong>{title}</strong>. {desc}</li>)}
              </ul>
              <div className="d-flex flex-wrap gap-3 mt-2">
                <Link to={`/services/${service.slug}`}>Découvrir la méthode complète « {profile.label} »</Link>
                <Link to={`/zones/${area.slug}`}>Tous les services de nettoyage {areaPhrase}</Link>
                {matchingGuide && <Link to={guidePath(matchingGuide.slug)}>{matchingGuide.title}</Link>}
              </div>
            </div>
            <div className="col-lg-5">
              <div className="p-4 border rounded-4 bg-light">
                <h3 className="h4 fw-bold text-primary">Ce qu’il faut indiquer pour le devis {areaPhrase}</h3>
                <ul className="mb-3">
                  {profile.quote.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <p>EMAS confirme le périmètre et la disponibilité après examen de l’adresse et de la demande.</p>
                <Link to={`/devis-gratuit?zone=${area.slug}&service=${service.slug}`} className="btn btn-primary rounded-pill fw-semibold">
                  Demander un devis gratuit
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section py-5 bg-light" data-editorial="standards">
        <div className="container">
          <h2 className="h3 fw-bold text-primary">Matériel et préparation des surfaces {areaPhrase}</h2>
          {semantic && <p>{semantic.term.equipment}</p>}
          {service.equipment.length > 0 && (
            <ul>
              {service.equipment.slice(0, 2).map(({ name, desc }) => <li key={name}><strong>{name}</strong>. {desc}</li>)}
            </ul>
          )}
          <p>{area.access}</p>
          <p className="mb-0">Précisez quels produits ont déjà été appliqués et si des supports exigent un entretien particulier. La nature de la surface guide le choix des accessoires, le dosage des produits et la quantité d’eau nécessaire. Un essai sur une partie discrète permet de vérifier la compatibilité de la méthode lorsqu’une finition est fragile ou inconnue.</p>
        </div>
      </section>
      <InterventionSteps title={`Comment se déroule la prestation ${areaPhrase} ?`} steps={steps} />
      <ChantiersSection area={area} nearbyAreas={details.nearby} />
      <IndicativePricingTable heading={`Quels sont les tarifs indicatifs pour « ${profile.label} » ${areaPhrase} ?`} services={[service]} individual />
      <LocalFaq title={`Questions sur le nettoyage ${areaPhrase}`} items={faqs} />

      <section className="section py-5 bg-light" aria-labelledby="local-gallery-heading">
        <div className="container">
          <h2 className="h3 fw-bold text-primary mb-4" id="local-gallery-heading">{profile.label} {areaPhrase} en images</h2>
          <div className="row g-3 g-lg-4">
            {gallery.map(([file, alt]) => (
              <div className="col-6" key={file}>
                <img
                  {...responsiveImage(photoPath(file), '', '(max-width: 767px) 46vw, (max-width: 1399px) 530px, 630px')}
                  className="local-service-photo local-service-photo-gallery"
                  alt={`${alt} ${areaPhrase}`}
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

      <NearbyZones
        areas={details.nearby}
        title="Ce service dans les zones voisines"
        areaPath={(other) => canonicalServicePath(service.slug, other.slug)}
      />

      <section className="section py-5 bg-white">
        <div className="container">
          <h2 className="h4 fw-bold text-primary">Autres services {areaPhrase}</h2>
          <ul className="list-unstyled d-flex flex-wrap gap-3 mb-0">
            {related.map((relatedSlug) => (
              <li key={relatedSlug}>
                <Link to={canonicalServicePath(relatedSlug, area.slug)}>
                  {localServiceProfiles[relatedSlug].label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

export default LocalServicePage;
