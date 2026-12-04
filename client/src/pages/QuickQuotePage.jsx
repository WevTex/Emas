import { useSearchParams } from 'react-router-dom';
import QuickQuoteForm from '../components/QuickQuoteForm';
import Seo from '../components/Seo';
import { localAreas } from '../data/localServiceAreas';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../seo/schemas';

const title = 'Devis gratuit de nettoyage à Casablanca';
const description = 'Demandez un devis EMAS selon le service, la surface et votre quartier à Casablanca ou aux environs.';
const path = '/devis-gratuit';

export default function QuickQuotePage() {
  const [params] = useSearchParams();
  const area = localAreas.find(({ slug }) => slug === params.get('zone'));

  return (
    <main className="local-silo-hero">
      <Seo title={title} path={path} description={description} structuredData={[
        buildWebPageSchema({ name: title, path, description }),
        buildBreadcrumbSchema([{ name: 'Accueil', path: '/' }, { name: 'Devis gratuit', path }])
      ]} />
      <div className="container local-silo-hero-grid">
        <div>
          <h1>{title}</h1>
          <p className="lead">Indiquez la prestation, la zone et la surface. EMAS vous rappelle pour préciser le tarif et les créneaux disponibles.</p>
        </div>
        <QuickQuoteForm key={area?.slug} initialArea={area?.slug} />
      </div>
    </main>
  );
}
