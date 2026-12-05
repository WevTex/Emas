import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { Breadcrumbs, QuoteActions } from '../components/LocalPageSections';
import { localServicePath, serviceAreaGroups } from '../data/localServiceAreas';
import { localServiceProfiles } from '../data/localServiceProfiles';
import { detailedServices } from '../data/servicesData';
import { buildBreadcrumbSchema, buildOrganizationSchema, buildWebPageSchema } from '../seo/schemas';

const path = '/zones';
const title = 'Zones d’intervention du nettoyage à Casablanca et au Maroc';
const description = 'Trouvez les services de nettoyage EMAS dans votre quartier de Casablanca ou votre commune. Comparez les prestations locales et demandez un devis.';
const services = detailedServices.filter(({ slug }) => Object.hasOwn(localServiceProfiles, slug));
const breadcrumbs = [{ name: 'Accueil', path: '/' }, { name: 'Zones d’intervention', path }];

export default function ServiceAreasPage() {
  return (
    <main>
      <Seo
        title={title}
        description={description}
        path={path}
        structuredData={[
          buildOrganizationSchema(),
          buildWebPageSchema({ name: title, description, path }),
          buildBreadcrumbSchema(breadcrumbs)
        ]}
      />
      <section className="inner-hero">
        <div className="container">
          <Breadcrumbs items={breadcrumbs} />
          <h1>Zones d’intervention de nettoyage</h1>
          <p>Choisissez votre quartier ou votre commune pour voir les prestations et demander un devis.</p>
          <QuoteActions dark />
        </div>
      </section>
      <div className="container py-4 py-lg-5">
        {serviceAreaGroups.map(({ label, areas }) => (
          <section className="mb-4 mb-lg-5" key={label}>
            <h2 className="h4 fw-bold text-primary mb-3">{label}</h2>
            <div className="row g-2 g-lg-3 align-items-start">
              {areas.map(({ slug, name }) => (
                <div className="col-sm-6 col-lg-4" key={slug}>
                  <details className="border rounded-4 p-3 bg-white" data-area={slug}>
                    <summary className="fw-semibold">{name}</summary>
                    <Link className="d-inline-block mt-2" to={`/zones/${slug}`}>Toutes les prestations à {name}</Link>
                    <ul className="list-unstyled border-top mt-3 pt-3 mb-0">
                      {services.map((service) => (
                        <li className="mb-2" key={service.slug}>
                          <Link to={localServicePath(service.slug, slug)}>{localServiceProfiles[service.slug].label}</Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
