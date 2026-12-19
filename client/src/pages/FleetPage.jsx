import { Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import Seo from '../components/Seo';
import { QuoteActions } from '../components/LocalPageSections';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../seo/schemas';
import { optimizedPhoto, responsiveImage } from '../utils/resolveMediaPath';

const coverage = [
  ['Casablanca', '/zones/casablanca'],
  ['Mohammedia', '/zones/mohammedia'],
  ['Dar Bouazza', '/zones/dar-bouazza'],
  ['Bouskoura', '/zones/bouskoura'],
  ['Nouaceur', '/zones/nouaceur'],
  ['Benslimane', '/zones/benslimane'],
  ['Berrechid', '/zones/berrechid'],
  ['Settat', '/zones/settat'],
  ['Rabat', '/zones/maroc'],
  ['Marrakech', '/zones/maroc'],
  ['Tanger', '/zones/maroc'],
  ['Agadir', '/zones/maroc']
];

function FleetPage() {
  const { content, apiBaseUrl } = useSiteData();
  const fleetSizes = [
    [1400, 630],
    [1280, 622],
    [1400, 630]
  ];

  return (
    <main>
      <Seo
        title="Équipes, matériel et zones d’intervention"
        description="Découvrez les équipes EMAS, leur matériel de nettoyage et les villes desservies au Maroc pour l’entretien à domicile, en entreprise et après chantier."
        path="/fleet"
        image={optimizedPhoto(content.fleet[0]?.image || '/2.webp')}
        keywords="materiel nettoyage, equipe nettoyage maroc, machines nettoyage, entretien bureaux, nettoyage chantier"
        structuredData={[
          buildWebPageSchema({
            name: 'Équipes EMAS Nettoyage',
            path: '/fleet',
            description: 'Équipes et moyens de nettoyage EMAS pour chaque type d’intervention.'
          }),
          buildBreadcrumbSchema([
            { name: 'Accueil', path: '/' },
            { name: 'Équipes', path: '/fleet' }
          ])
        ]}
      />
      <section className="inner-hero inner-hero-fleet">
        <div className="container">
          <h1>Équipes, matériel de nettoyage et zones d’intervention</h1>
          <p>Agents formés, superviseurs, machines industrielles et produits adaptés pour des interventions propres et fiables.</p>
          <QuoteActions dark />
        </div>
      </section>

      <section className="section fleet-section">
        <div className="container">
          <h2 className="section-title">Catégories d’Intervention</h2>
          <div className="row g-4 mt-2">
            {content.fleet.map((item, idx) => {
              const [w, h] = fleetSizes[idx] || [1400, 630];
              return (
                <div className="col-12 col-lg-4" key={item.name}>
                  <div className="fleet-card h-100">
                    <img {...responsiveImage(item.image, apiBaseUrl, '(max-width: 991px) 92vw, 380px')} alt={item.name} width={w} height={h} className="img-fluid fleet-image" loading="lazy" decoding="async" />
                    <div className="p-4">
                      <h3 className="h5">{item.name}</h3>
                      <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Nos Villes & Secteurs</h2>
          <div className="row g-3 mt-2">
            {coverage.map(([zone, to]) => (
              <div className="col-sm-6 col-lg-3" key={zone}>
                <Link to={to} className="coverage-item d-block text-decoration-none">
                  <i className="bi bi-geo-alt-fill me-2" />{zone}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section light-area">
        <div className="container">
          <h2 className="section-title">Moyens et Prestations</h2>
          <div className="table-responsive mt-4">
            <table className="table cmpf-table">
              <thead><tr><th>Prestation</th><th>Domicile</th><th>Entreprise</th><th>Événement</th></tr></thead>
              <tbody>
                <tr><td>Nettoyage régulier</td><td>Oui</td><td>Oui</td><td>Sur demande</td></tr>
                <tr><td>Grand nettoyage</td><td>Oui</td><td>Oui</td><td>Oui</td></tr>
                <tr><td>Vitrerie / Façades</td><td>Oui</td><td>Oui</td><td>Selon besoin</td></tr>
                <tr><td>Désinfection</td><td>Oui</td><td>Oui</td><td>Oui</td></tr>
              </tbody>
            </table>
          </div>
          <div className="d-flex flex-wrap gap-3 mt-4">
            <Link to="/services" className="btn btn-outline-primary rounded-pill">Catalogue des services</Link>
            <Link to="/services-entreprises" className="btn btn-outline-primary rounded-pill">Offre Entreprises B2B</Link>
            <Link to="/zones" className="btn btn-outline-primary rounded-pill">Toutes nos zones d’intervention</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Qualité et Fiabilité</h2>
          <div className="row g-4 mt-2">
            <div className="col-md-4"><div className="number-card h-100"><h3 className="number-card-title h4">Propreté</h3><p>Agents attentifs aux détails, aux surfaces sensibles et à la finition.</p></div></div>
            <div className="col-md-4"><div className="number-card h-100"><h3 className="number-card-title h4">Sécurité</h3><p>Produits adaptés, matériel contrôlé et respect des consignes du lieu.</p></div></div>
            <div className="col-md-4"><div className="number-card h-100"><h3 className="number-card-title h4">Sérénité</h3><p>Planning clair, équipe ponctuelle et suivi après intervention.</p></div></div>
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="container text-center">
          <h2>Besoin d’une équipe de nettoyage adaptée ?</h2>
          <p className="mb-4">EMAS Nettoyage mobilise rapidement les agents et le matériel selon votre besoin.</p>
          <Link to="/devis-gratuit" className="btn btn-emergency">Demander un Devis Gratuit</Link>
        </div>
      </section>
    </main>
  );
}

export default FleetPage;
