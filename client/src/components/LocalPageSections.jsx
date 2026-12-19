import { Link } from 'react-router-dom';
import { contactLinks, QUOTE_PHONE, quoteMessage, trackConversion } from '../utils/contactLinks';

export function Breadcrumbs({ items, light = false, label = 'Fil d’Ariane' }) {
  return (
    <nav aria-label={label} className={light ? 'mb-3' : 'service-breadcrumb mb-3'}>
      <ol className="breadcrumb mb-0">
        {items.slice(0, -1).map(({ name, path }) => (
          <li className="breadcrumb-item" key={path}><Link to={path}>{name}</Link></li>
        ))}
        <li className="breadcrumb-item active" aria-current="page">{items.at(-1).name}</li>
      </ol>
    </nav>
  );
}

export function QuoteActions({ areaPhrase, service, dark = false }) {
  const { telephone, whatsapp } = contactLinks(QUOTE_PHONE);
  return (
    <div className="local-service-actions">
      <a
        className={dark ? 'btn btn-outline-light fw-semibold' : 'btn btn-primary fw-semibold'}
        href={telephone}
        onClick={() => trackConversion('call_quote_actions')}
      >
        <i className="bi bi-telephone-fill me-2" aria-hidden="true" />Appeler pour un devis gratuit · <bdi>07 25 57 25 50</bdi>
      </a>
      <a
        className="btn btn-success fw-semibold"
        href={whatsapp(quoteMessage(areaPhrase, service))}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackConversion('whatsapp_quote_actions')}
      >
        <i className="bi bi-whatsapp me-2" aria-hidden="true" />Devis gratuit sur WhatsApp
      </a>
    </div>
  );
}

export function InterventionSteps({ title, steps }) {
  return (
    <section className="section py-5 bg-light" data-editorial="process">
      <div className="container">
        <h2 className="h3 fw-bold text-primary mb-4">{title}</h2>
        <ol className="row g-3 list-unstyled mb-0">
          {steps.map(({ title, desc }, index) => (
            <li className="col-md-4" key={title}>
              <div className="service-process-card h-100">
                <div className="process-step-num" aria-hidden="true">{index + 1}</div>
                <h3 className="h5 fw-bold">{title}</h3>
                <p className="mb-0">{desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function LocalFaq({ title, items }) {
  return (
    <section className="section py-5 bg-white" data-editorial="faq">
      <div className="container" style={{ maxWidth: '850px' }}>
        <h2 className="h3 fw-bold text-primary mb-4">{title}</h2>
        {items.map(({ q, a }) => (
          <details className="p-3 mb-3 border rounded-3" key={q}>
            <summary className="fw-semibold">{q}</summary>
            <p className="mb-0 mt-2">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function NearbyZones({ areas, title = 'Zones proches à Casablanca', areaPath = ({ slug }) => `/zones/${slug}` }) {
  return (
    <section className="container py-5">
      <h2 className="h3 fw-bold text-primary">{title}</h2>
      <ul className="silo-link-grid">
        {areas.map((area) => <li key={area.slug}><Link to={areaPath(area)}>{area.name}</Link></li>)}
      </ul>
      <Link to="/zones">Voir toutes les zones d’intervention</Link>
    </section>
  );
}
