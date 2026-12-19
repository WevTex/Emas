import { Link } from 'react-router-dom';
import { localServicePath, serviceAreaGroups } from '../data/localServiceAreas';
import { isIndexableLocalCombo } from '../data/localServiceProfiles';

export function AreaLinks({ serviceSlug, areas }) {
  const indexableAreas = areas.filter((area) => isIndexableLocalCombo(serviceSlug, area));
  if (!indexableAreas.length) return null;

  return (
    <ul className="list-unstyled d-flex flex-wrap gap-2 mb-0">
      {indexableAreas.map(({ slug, name }) => (
        <li key={slug}>
          <Link to={localServicePath(serviceSlug, slug)} className="btn btn-sm btn-outline-primary rounded-pill">
            {name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function ServiceAreaLinks({ serviceSlug, currentArea }) {
  const groups = serviceAreaGroups
    .map(({ label, areas }) => ({
      label,
      areas: areas.filter((area) => area.slug !== currentArea && isIndexableLocalCombo(serviceSlug, area))
    }))
    .filter(({ areas }) => areas.length > 0);

  if (!groups.length) return null;

  return (
    <section className="section py-5 bg-white" aria-labelledby="service-areas-heading">
      <div className="container">
        <h2 className="h3 fw-bold text-primary" id="service-areas-heading">Choisir une zone d’intervention</h2>
        <p>Choisissez votre secteur pour préparer le devis avec les détails d’accès et les surfaces à traiter.</p>
        <div className="row g-3">
          {groups.map(({ label, areas }) => (
            <div className="col-md-6" key={label}>
              <div className="h-100 border rounded-4 p-3">
                <h3 className="h6 fw-bold">{label}</h3>
                <AreaLinks serviceSlug={serviceSlug} areas={areas} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
