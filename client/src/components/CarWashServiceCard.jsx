import { Link } from 'react-router-dom';
import {
  CAR_WASH_AR_PATH,
  CAR_WASH_AR_TITLE,
  CAR_WASH_IMAGE,
  CAR_WASH_IMAGE_SMALL,
  CAR_WASH_PATH,
  CAR_WASH_TITLE
} from '../data/carWashService';

export default function CarWashServiceCard({ arabic = false }) {
  const title = arabic ? CAR_WASH_AR_TITLE : CAR_WASH_TITLE;
  const path = arabic ? CAR_WASH_AR_PATH : CAR_WASH_PATH;
  const description = arabic
    ? 'غسيل السيارة من الداخل والخارج وتنظيف المقاعد في موقف خاص مسموح به في الدار البيضاء والنواحي.'
    : 'Lavage intérieur et extérieur, avec nettoyage des sièges, sur une place privée autorisée à Casablanca et dans les environs.';

  return (
    <div className="col-12 col-md-6 col-lg-4">
      <div className="home-service-card h-100">
        <div className="home-service-image-wrap">
          <img
            className="home-service-img"
            src={CAR_WASH_IMAGE}
            srcSet={`${CAR_WASH_IMAGE_SMALL} 400w, ${CAR_WASH_IMAGE} 1200w`}
            sizes="(max-width: 767px) 92vw, (max-width: 991px) 46vw, 380px"
            alt={arabic ? 'تنظيف مقعد سيارة من القماش' : 'Nettoyage d’un siège de voiture en tissu'}
            width="1200"
            height="800"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="home-service-body">
          <h3 className="m-0">
            <Link to={path} className="home-service-title">
              <span>{title}</span>
              <i className={arabic ? 'bi bi-arrow-left' : 'bi bi-arrow-right'} aria-hidden="true" />
            </Link>
          </h3>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
}
