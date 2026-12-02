import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

export default function NotFoundPage() {
  return (
    <main>
      <Seo
        title="Page introuvable (404)"
        description="La page demandee est introuvable. Decouvrez nos services de nettoyage professionnel au Maroc ou contactez EMAS Nettoyage."
        noindex
      />
      <section className="inner-hero">
        <div className="container">
          <span className="badge service-hero-badge mb-3">ERREUR 404</span>
          <h1>Page introuvable</h1>
          <p>La page que vous recherchez n&apos;existe pas ou a été déplacée. Retrouvez ci-dessous l&apos;accès à nos services de nettoyage au Maroc.</p>
          <div className="d-flex flex-wrap gap-2 mt-3">
            <Link to="/" className="btn btn-emergency">Retour à l&apos;accueil</Link>
            <Link to="/services" className="btn btn-light">Tous nos services</Link>
            <Link to="/contact" className="btn btn-outline-light rounded-pill px-4">Demander un devis</Link>
          </div>
        </div>
      </section>
      <section className="section py-5 bg-white">
        <div className="container">
          <h2 className="section-title mb-4">Liens utiles sur EMAS Nettoyage</h2>
          <div className="row g-3">
            <div className="col-md-4">
              <div className="p-4 border rounded-4 h-100">
                <h3 className="h5 fw-bold" style={{ color: '#04508d' }}>Nos Prestations</h3>
                <p className="small text-muted">Vitres, panneaux solaires, canapés, tapis, grand ménage, fin de chantier et sols.</p>
                <Link to="/services" className="fw-bold">Voir les services →</Link>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 border rounded-4 h-100">
                <h3 className="h5 fw-bold" style={{ color: '#04508d' }}>Services aux Entreprises</h3>
                <p className="small text-muted">Entretien de bureaux, commerces, entrepôts, copropriétés et événements.</p>
                <Link to="/services-entreprises" className="fw-bold">Découvrir l&apos;offre B2B →</Link>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 border rounded-4 h-100">
                <h3 className="h5 fw-bold" style={{ color: '#04508d' }}>Équipes &amp; Contact</h3>
                <p className="small text-muted">Consultez nos zones d&apos;intervention au Maroc ou demandez un devis gratuit.</p>
                <div className="d-flex gap-3">
                  <Link to="/fleet" className="fw-bold">Zones →</Link>
                  <Link to="/gallery" className="fw-bold">Galerie →</Link>
                  <Link to="/contact" className="fw-bold">Contact →</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
