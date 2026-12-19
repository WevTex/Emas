import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import ChantiersSection from '../components/ChantiersSection';
import { Breadcrumbs, InterventionSteps, LocalFaq, NearbyZones, QuoteActions } from '../components/LocalPageSections';
import { localAreaPhrase, localAreas } from '../data/localServiceAreas';
import { detailedServices } from '../data/servicesData';
import { canonicalServicePath, isConsolidatedArea, isIndexableLocalCombo, localServiceProfiles } from '../data/localServiceProfiles';
import { describeZone, zoneBreadcrumbs, zoneFaqs } from '../data/zoneEditorial';
import { specializedServicePath, specializedServiceCatalog } from '../data/specializedServiceCatalog';
import { buildBreadcrumbSchema, buildFaqSchema, buildOrganizationSchema, buildWebPageSchema } from '../seo/schemas';
import { buildLocalDescription } from '../seo/localDescription';
import NotFoundPage from './NotFoundPage';

export default function ZoneOverviewPage() {
  const { areaSlug } = useParams();
  const area = localAreas.find(({ slug }) => slug === areaSlug);
  if (!area) return <NotFoundPage />;

  const path = `/zones/${area.slug}`;
  const phrase = localAreaPhrase(area);
  const title = `Société de nettoyage ${phrase} – Devis gratuit`;
  const seoTitle = title.length <= 60 ? title : `Nettoyage ${phrase} – Devis gratuit`.slice(0, 60);
  const description = buildLocalDescription('Nettoyage de vitres, bureaux et logements, et remise en état après travaux', phrase);
  const details = describeZone(area);
  const breadcrumbs = zoneBreadcrumbs(area);
  const faqs = zoneFaqs(area, details);
  const services = detailedServices.filter(({ slug }) => Object.hasOwn(localServiceProfiles, slug));
  const specialties = specializedServiceCatalog.filter(({ zoneSlugs }) => zoneSlugs.includes(area.slug));
  const steps = [
    { title: 'Décrire la demande', desc: `Indiquez le bâtiment, la surface et la date à laquelle les lieux doivent être prêts. ${details.planning}` },
    { title: 'Préparer les accès et nettoyer', desc: `${area.access} L’équipe valide ensuite les protections, l’ordre de passage et le matériel à utiliser.` },
    { title: 'Contrôler et restituer les lieux', desc: details.review }
  ];

  return (
    <main>
      <Seo title={seoTitle} path={path} description={description} image="/hero.webp" structuredData={[
        buildOrganizationSchema(),
        buildWebPageSchema({ name: title, path, description }),
        buildBreadcrumbSchema(breadcrumbs),
        buildFaqSchema(faqs)
      ]} />
      <section className="local-silo-hero">
        <div className="container">
          <Breadcrumbs items={breadcrumbs} light />
          <h1 className="mt-3">{title}</h1>
          <p className="lead" data-editorial="intro">{details.intro}</p>
          <QuoteActions areaPhrase={phrase} />
          <Link className="d-inline-block mt-3" to={`/devis-gratuit?zone=${area.slug}`}>Accéder au formulaire de devis</Link>
        </div>
      </section>
      <section className="container py-5" data-editorial="services">
        <h2 className="h3 fw-bold text-primary">Nos services disponibles {phrase}</h2>
        <p>{details.priorities}</p>
        <p>{details.services}</p>
        <ul className="silo-link-grid">
          {services.map(({ slug, title: serviceTitle }) => {
            const target = isConsolidatedArea(area.slug) || isIndexableLocalCombo(slug, area)
              ? canonicalServicePath(slug, area.slug)
              : `/services/${slug}`;
            return <li key={slug}><Link to={target}>{serviceTitle}</Link></li>;
          })}
        </ul>
        {specialties.length > 0 && (
          <>
            <h3 className="h5 mt-4">Prestations spécialisées {phrase}</h3>
            <ul className="silo-link-grid">
              {specialties.map(({ slug, title }) => (
                <li key={slug}><Link to={specializedServicePath(slug)}>{title}</Link></li>
              ))}
            </ul>
          </>
        )}
      </section>
      <section className="section py-5 bg-light" data-editorial="standards">
        <div className="container">
          <h2 className="h3 fw-bold text-primary">Matériel professionnel et entretien raisonné {phrase}</h2>
          <p>Le matériel est choisi selon le revêtement et l’encrassement. La microfibre facilite l’entretien courant avec peu de produit. Un sol dur compatible peut être traité à la monobrosse, tandis que l’injection-extraction est réservée aux textiles qui supportent le nettoyage humide. Pour certains vitrages extérieurs, l’eau pure permet de laver sans détergent. Sur une finition fragile, l’équipe commence par un essai sur une petite zone.</p>
          <p className="mb-0">Signalez les surfaces cirées, les traitements antérieurs et les consignes du fabricant. Les passages humides sont à baliser. Dans un local occupé, indiquez quelles zones doivent rester en service.</p>
        </div>
      </section>
      {details.scenario && (
        <section className="container py-5" data-editorial="scenario">
          <h2 className="h3 fw-bold text-primary">Exemple de préparation {phrase}</h2>
          <p className="mb-0">{details.scenario}</p>
        </section>
      )}
      <InterventionSteps title={`Une intervention en trois étapes ${phrase}`} steps={steps} />
      <ChantiersSection area={area} nearbyAreas={details.nearby} />
      <LocalFaq title={`Vos questions sur le nettoyage ${phrase}`} items={faqs} />
      <NearbyZones title={area.group === 'pays' ? 'Casablanca et les secteurs desservis' : undefined} areas={details.nearby} />
    </main>
  );
}
