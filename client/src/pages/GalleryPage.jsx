import { Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import ChantiersSection from '../components/ChantiersSection';
import { QuoteActions } from '../components/LocalPageSections';
import Seo from '../components/Seo';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../seo/schemas';
import { optimizedPhoto, responsiveImage } from '../utils/resolveMediaPath';

const missions = [
  { city: 'Casablanca', to: '/zones/casablanca', serviceTo: '/services/grand-menage', type: 'Grand nettoyage appartement après déménagement', time: 'Livré' },
  { city: 'Sidi Maârouf', to: '/zones/sidi-maarouf', serviceTo: '/services/nettoyage-de-bureaux', type: 'Entretien régulier de bureaux et sanitaires', time: 'Planifié' },
  { city: 'Bouskoura', to: '/zones/bouskoura', serviceTo: '/services/nettoyage-fin-de-chantier', type: 'Nettoyage fin de chantier et vitrerie', time: 'Contrôlé' },
  { city: 'Mohammedia', to: '/zones/mohammedia', serviceTo: '/services/nettoyage-parties-communes', type: 'Entretien parties communes et syndics', time: 'Continu' }
];

const gallerySizes = [
  [1400, 680],
  [720, 989],
  [1200, 1600],
  [1200, 1600],
  [1200, 1600],
  [1400, 1400]
];

function GalleryPage() {
  const { content, apiBaseUrl } = useSiteData();

  return (
    <main>
      <Seo
        title="Galerie des interventions de nettoyage"
        description="Découvrez en images les prestations EMAS au Maroc : entretien de logements et de bureaux, nettoyage des vitres et remise en état après travaux."
        path="/gallery"
        image={optimizedPhoto(content.gallery[0] || '/5.webp')}
        keywords="galerie nettoyage, photos nettoyage, nettoyage bureaux, nettoyage chantier, emas nettoyage"
        structuredData={[
          buildWebPageSchema({
            name: 'Galerie EMAS Nettoyage',
            path: '/gallery',
            description: 'Photos et missions réalisées par EMAS Nettoyage.'
          }),
          buildBreadcrumbSchema([
            { name: 'Accueil', path: '/' },
            { name: 'Galerie', path: '/gallery' }
          ])
        ]}
      />
      <section className="inner-hero inner-hero-gallery">
        <div className="container">
          <h1>Galerie des interventions de nettoyage EMAS</h1>
          <p>Exemples de prestations de nettoyage, d’entretien, de remise en état et de désinfection assurées par EMAS à Casablanca et au Maroc.</p>
          <QuoteActions dark />
        </div>
      </section>

      <section className="section gallery-section">
        <div className="container">
          <h2 className="section-title">Scènes de Nettoyage</h2>
          <div className="gallery-grid mt-4">
            {content.gallery.map((image, idx) => {
              const [w, h] = gallerySizes[idx] || [1200, 900];
              return (
                <div className="gallery-item" key={image}>
                  <img {...responsiveImage(image, apiBaseUrl, '(max-width: 576px) 92vw, (max-width: 767px) 46vw, 380px')} alt={`Intervention EMAS Nettoyage Casablanca ${idx + 1}`} width={w} height={h} loading="lazy" decoding="async" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ChantiersSection />

      <section className="section light-area">
        <div className="container">
          <h2 className="section-title">Missions Réalisées</h2>
          <div className="row g-4 mt-2">
            {missions.map((mission) => (
              <div key={`${mission.city}-${mission.type}`} className="col-md-6 col-lg-3">
                <div className="timeline-card h-100">
                  <h3 className="h6"><Link to={mission.to}>{mission.city}</Link></h3>
                  <p><Link to={mission.serviceTo}>{mission.type}</Link></p>
                  <span className="timeline-no">{mission.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Témoignages</h2>
          <div className="row g-4 mt-2">
            {content.testimonials.map((person) => (
              <div className="col-12 col-lg-4" key={person.name}>
                <div className="testimonial-card h-100">
                  <p>"{person.text}"</p>
                  <h3 className="h6">{person.name}</h3>
                  <small>{person.role}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="container text-center">
          <h2>Besoin d’une intervention EMAS Nettoyage ?</h2>
          <p className="mb-4">EMAS assure une prestation propre et organisée sur simple demande.</p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Link to="/devis-gratuit" className="btn btn-emergency">Demander un Devis Gratuit</Link>
            <Link to="/services" className="btn btn-light">Voir tous les services</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default GalleryPage;
