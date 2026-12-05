import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import { localAreaPhrase, localAreas, localServicePath } from '../data/localServiceAreas';
import { detailedServices } from '../data/servicesData';
import { localServiceProfiles } from '../data/localServiceProfiles';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../seo/schemas';
import { buildLocalDescription } from '../seo/localDescription';
import NotFoundPage from './NotFoundPage';

export default function ZoneOverviewPage() {
  const { areaSlug } = useParams();
  const area = localAreas.find(({ slug }) => slug === areaSlug);
  if (!area) return <NotFoundPage />;

  const path = `/zones/${area.slug}`;
  const phrase = localAreaPhrase(area);
  const title = `Société de nettoyage ${phrase} – Devis gratuit`;
  const description = buildLocalDescription('Nettoyage de vitres, bureaux et logements, et remise en état après travaux', phrase);
  const nearby = localAreas.filter((other) => other !== area && other.group === area.group);

  return (
    <main>
      <Seo title={title} path={path} description={description} structuredData={[
        buildWebPageSchema({ name: title, path, description }),
        buildBreadcrumbSchema([
          { name: 'Accueil', path: '/' }, { name: 'Zones', path: '/zones' }, { name: area.name, path }
        ])
      ]} />
      <section className="local-silo-hero">
        <div className="container">
          <Link to="/zones">Toutes les zones</Link>
          <h1 className="mt-3">{title}</h1>
          <p className="lead">{area.access}</p>
          <Link className="btn quick-quote-submit" to={`/devis-gratuit?zone=${area.slug}`}>Demander un devis gratuit</Link>
        </div>
      </section>
      <section className="container py-5">
        <h2 className="h3">Services de nettoyage {phrase}</h2>
        <ul className="silo-link-grid">
          {detailedServices.filter(({ slug }) => Object.hasOwn(localServiceProfiles, slug)).map(({ slug, title: serviceTitle }) => (
            <li key={slug}><Link to={localServicePath(slug, area.slug)}>{serviceTitle}</Link></li>
          ))}
        </ul>
        {nearby.length > 0 && (
          <>
            <h2 className="h4 mt-4">Autres secteurs à proximité</h2>
            <ul className="silo-link-grid">
              {nearby.map(({ slug, name }) => <li key={slug}><Link to={`/zones/${slug}`}>{name}</Link></li>)}
            </ul>
          </>
        )}
      </section>
    </main>
  );
}
