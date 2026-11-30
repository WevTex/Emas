import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

export default function NotFoundPage() {
  return (
    <section className="inner-hero">
      <Seo title="Page introuvable" noindex />
      <div className="container">
        <h1>Page introuvable</h1>
        <p>Retrouvez les prestations disponibles dans notre catalogue.</p>
        <Link to="/services" className="btn btn-light">Voir nos services</Link>
      </div>
    </section>
  );
}
