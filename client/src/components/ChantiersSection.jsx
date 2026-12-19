import { useId } from 'react';
import { Link } from 'react-router-dom';
import { nearbyChantiers } from '../data/chantiers';
import { localAreas } from '../data/localServiceAreas';
import { getServiceBySlug } from '../data/servicesData';

const phasesFr = [['avant', 'Avant'], ['pendant', 'Pendant'], ['apres', 'Après']];
const phasesAr = [['avant', 'قبل'], ['pendant', 'أثناء'], ['apres', 'بعد']];

export default function ChantiersSection({ area, nearbyAreas = [], language = 'fr' }) {
  const headingId = useId();
  const arabic = language === 'ar';
  const examples = nearbyChantiers(area, nearbyAreas);
  if (!examples.length) return null;
  const phases = arabic ? phasesAr : phasesFr;

  return (
    <section className="section py-5 bg-light" aria-labelledby={headingId} lang={arabic ? 'ar-MA' : 'fr'} dir={arabic ? 'rtl' : 'ltr'}>
      <div className="container">
        <h2 className="h3 fw-bold text-primary" id={headingId}>
          {arabic ? 'أمثلة لأعمال التنظيف الميدانية' : 'Exemples de chantiers de nettoyage'}
        </h2>
        <p>
          {arabic
            ? 'نماذج توضيحية لطريقة تحضير التدخل وتحديد المعدات والخطوات قبل تسليم عرض السعر النهائي.'
            : 'Scénarios illustratifs pour préparer un devis. Les surfaces et durées sont des hypothèses de travail. Les emplacements photo sont réservés aux images des interventions documentées.'}
        </p>
        <div className="row g-3 align-items-start">
          {examples.map((example) => {
            const zone = localAreas.find(({ slug }) => slug === example.zone);
            const service = getServiceBySlug(example.service);
            return (
              <article className={examples.length > 1 ? 'col-lg-6' : 'col-12'} key={example.slug}>
                <div className="bg-white border rounded-4 p-3 p-md-4 h-100">
                  {area?.slug === zone.slug
                    ? <span className="badge text-bg-light border mb-2">{zone.name}</span>
                    : <Link className="badge text-bg-light border mb-2" to={`/zones/${zone.slug}`}>{zone.name}</Link>}
                  <h3 className="h5 fw-bold">{example.title}</h3>
                  <p className="mb-2">{example.situation}</p>
                  <p className="mb-2">
                    <Link to={`/services/${service.slug}`}>{service.title}</Link> · {example.surface} · {example.duration}
                  </p>
                  <details>
                    <summary className="fw-semibold">
                      {arabic ? 'عرض طريقة العمل ونقاط المراقبة' : 'Voir la méthode et les points de contrôle'}
                    </summary>
                    <dl className="mt-3 mb-3">
                      <dt>{arabic ? 'المعدات والمنتجات المقترحة' : 'Matériel et produits envisagés'}</dt>
                      <dd>{example.equipment}</dd>
                      <dt>{arabic ? 'خطة التدخل' : 'Intervention prévue'}</dt>
                      <dd>{example.plan}</dd>
                      <dt>{arabic ? 'المراقبة قبل التسليم' : 'Contrôle avant restitution'}</dt>
                      <dd>{example.check}</dd>
                    </dl>
                    <div className="row g-2">
                      {phases.map(([suffix, label], index) => {
                        const filename = `${example.slug}-${suffix}.webp`;
                        const alt = example.views[index];
                        const photo = example.photos?.[suffix];
                        return (
                          <figure className="col-4 mb-0" key={suffix}>
                            {photo ? (
                              <img className="img-fluid rounded-2" src={`/chantiers/${filename}`} alt={alt}
                                width={photo.width} height={photo.height} loading="lazy" decoding="async" />
                            ) : (
                              <div className="ratio ratio-4x3 border rounded-2 bg-light" data-filename={filename}>
                                <span className="d-flex align-items-center justify-content-center text-secondary text-center small px-1">
                                  {arabic ? 'صورة ميدانية' : 'Photo à ajouter'}
                                </span>
                              </div>
                            )}
                            <figcaption className="mt-1 small fw-semibold">{label}</figcaption>
                          </figure>
                        );
                      })}
                    </div>
                  </details>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
