import { Link } from 'react-router-dom';
import { localServicePath, serviceAreaGroups } from '../data/localServiceAreas';

export function AreaLinks({ serviceSlug, areas }) {
  return (
    <ul className="list-unstyled d-flex flex-wrap gap-2 mb-0">
      {areas.map(({ slug, name }) => (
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
  return (
    <section className="section py-5 bg-white" aria-labelledby="service-areas-heading">
      <div className="container">
        <h2 className="h3 fw-bold text-primary" id="service-areas-heading">Choisir une zone d’intervention</h2>
        <p>Choisissez votre secteur pour préparer le devis avec les détails d’accès et les surfaces à traiter.</p>
        <div className="row g-3">
          {serviceAreaGroups.map(({ label, areas }) => (
            <div className="col-md-6" key={label}>
              <div className="h-100 border rounded-4 p-3">
                <h3 className="h6 fw-bold">{label}</h3>
                <AreaLinks serviceSlug={serviceSlug} areas={areas.filter(({ slug }) => slug !== currentArea)} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
