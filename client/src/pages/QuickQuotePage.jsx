import { Link, useSearchParams } from 'react-router-dom';
import IndicativePricingTable from '../components/IndicativePricingTable';
import { QuoteActions } from '../components/LocalPageSections';
import QuickQuoteForm from '../components/QuickQuoteForm';
import Seo from '../components/Seo';
import { localAreas } from '../data/localServiceAreas';
import { detailedServices, getServiceBySlug } from '../data/servicesData';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../seo/schemas';

const title = 'Devis gratuit de nettoyage à Casablanca';
const description = 'Demandez un devis gratuit pour votre nettoyage à Casablanca et aux environs. Indiquez la prestation, votre quartier et la surface à nettoyer.';
const path = '/devis-gratuit';

export default function QuickQuotePage() {
  const [params] = useSearchParams();
  const area = localAreas.find(({ slug }) => slug === params.get('zone'));
  const service = getServiceBySlug(params.get('service'));

  return (
    <main>
      <Seo title={title} path={path} description={description} image="/hero.webp" structuredData={[
        buildWebPageSchema({ name: title, path, description }),
        buildBreadcrumbSchema([{ name: 'Accueil', path: '/' }, { name: 'Devis gratuit', path }])
      ]} />
      <section className="local-silo-hero">
        <div className="container local-silo-hero-grid">
          <div>
            <h1>{title}</h1>
            <p className="lead">Indiquez la prestation, la zone et la surface. EMAS vous rappelle sous 1h pour confirmer les tâches, le tarif indicatif (à partir de 150 DH) et les créneaux disponibles.</p>
            <QuoteActions areaPhrase={area ? `à ${area.name}` : undefined} service={service?.title} dark />
          </div>
          <QuickQuoteForm key={`${area?.slug}/${service?.slug}`} initialArea={area?.slug} initialService={service?.title} />
        </div>
      </section>
      <IndicativePricingTable
        heading="Repères tarifaires indicatifs à Casablanca"
        services={detailedServices.slice(0, 6)}
      />
      <section className="container py-5">
        <h2 className="h4 fw-bold text-primary">Explorer nos prestations et zones</h2>
        <div className="d-flex flex-wrap gap-3 mt-2">
          <Link to="/services" className="btn btn-outline-primary rounded-pill">Tous nos services de nettoyage</Link>
          <Link to="/services-entreprises" className="btn btn-outline-primary rounded-pill">Offre Entreprises & B2B</Link>
          <Link to="/zones" className="btn btn-outline-primary rounded-pill">Quartiers et villes d’intervention</Link>
          <Link to="/blog" className="btn btn-outline-primary rounded-pill">Guides et comparatifs tarifs</Link>
        </div>
      </section>
    </main>
  );
}
