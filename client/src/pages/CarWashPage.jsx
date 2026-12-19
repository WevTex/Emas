import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import { Breadcrumbs, InterventionSteps, LocalFaq, NearbyZones } from '../components/LocalPageSections';
import { localAreaPhrase, localAreas } from '../data/localServiceAreas';
import { canonicalServicePath } from '../data/localServiceProfiles';
import { serviceLocales } from '../data/serviceLocales';
import { serviceSemantics } from '../data/serviceSemantics';
import { describeZone, zoneBreadcrumbs } from '../data/zoneEditorial';
import { carWashPrice, carWashPricing } from '../data/carWashPricing';
import {
  CAR_WASH_AR_PATH, CAR_WASH_AR_TITLE, CAR_WASH_IMAGE, CAR_WASH_IMAGE_SMALL,
  CAR_WASH_PATH, CAR_WASH_SLUG, carWashZonePath
} from '../data/carWashService';
import { carWashProfiles, carWashZones } from '../data/carWashZones';
import { carWashFaqs, carWashMetadata } from '../seo/carWashSeo';
import { buildBreadcrumbSchema, buildFaqSchema, buildOrganizationSchema, buildServiceSchema, buildWebPageSchema } from '../seo/schemas';
import { contactLinks, QUOTE_PHONE, trackConversion } from '../utils/contactLinks';
import { resolveMediaPath } from '../utils/resolveMediaPath';
import NotFoundPage from './NotFoundPage';

const label = 'Lavage voiture à domicile';
const serviceKeys = Object.keys(serviceSemantics);
const sectors = [
  ['Centre & urbain', ['urban']],
  ['Villas & résidentiel', ['villa', 'coast']],
  ['Pro & industriel', ['business']],
  ['Périphérie', ['residential']]
];

function CarWashActions({ arabic, place }) {
  const { telephone, whatsapp } = contactLinks(QUOTE_PHONE);
  const message = arabic
    ? 'السلام عليكم إيماس، أود عرض سعر مجاني لغسيل السيارة في المنزل بالدار البيضاء. نوع السيارة ومكان الوقوف:'
    : `Bonjour Emas Nettoyage, je souhaite un devis gratuit pour un lavage voiture à domicile ${place}. Type de véhicule et emplacement :`;
  return (
    <div className="local-service-actions">
      <a className="btn btn-outline-light fw-semibold" href={telephone} onClick={() => trackConversion('call_car_wash')}>
        <i className="bi bi-telephone-fill" aria-hidden="true" />
        {arabic ? 'اتصل لطلب عرض سعر' : 'Appeler pour un devis gratuit'} <bdi dir="ltr">07 25 57 25 50</bdi>
      </a>
      <a className="btn btn-success fw-semibold" href={whatsapp(message)} target="_blank" rel="noreferrer" onClick={() => trackConversion('whatsapp_car_wash')}>
        <i className="bi bi-whatsapp" aria-hidden="true" />
        {arabic ? 'عرض سعر مجاني عبر واتساب' : 'Devis gratuit sur WhatsApp'}
      </a>
    </div>
  );
}

function CarWashPriceTable({ language }) {
  const arabic = language === 'ar';
  return (
    <section className="container py-5" aria-labelledby="car-wash-pricing">
      <h2 className="h3 fw-bold text-primary" id="car-wash-pricing">{arabic ? 'الخدمات وعرض السعر' : 'Prestations et devis indicatifs'}</h2>
      <table className="table table-bordered align-middle mb-0" style={{ tableLayout: 'fixed', overflowWrap: 'anywhere' }}>
        <caption className="visually-hidden">{arabic ? 'تقدير غسيل السيارات' : 'Estimation du lavage automobile'}</caption>
        <thead className="table-light">
          <tr>
            <th scope="col" style={{ width: '65%' }}>{arabic ? 'الخدمة' : 'Prestation'}</th>
            <th scope="col">{arabic ? 'التقدير' : 'Estimation'}</th>
          </tr>
        </thead>
        <tbody>
          {carWashPricing.services.map(service => (
            <tr key={service.id}>
              <th scope="row" className="text-start">{service[language]}</th>
              <td className="text-start">{carWashPrice(service, language)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function ZoneDirectory() {
  return (
    <section className="container py-5" aria-labelledby="car-wash-zones">
      <h2 className="h3 fw-bold text-primary" id="car-wash-zones">Lavage auto par quartier et commune</h2>
      <div className="row g-3">
        {sectors.map(([name, profiles]) => (
          <div className="col-md-6" key={name}>
            <div className="p-3 bg-light rounded-3 h-100 border">
              <h3 className="h5">{name}</h3>
              <ul className="silo-link-grid mb-0">
                {localAreas.filter(area => profiles.includes(carWashZones[area.slug][0])).map(area => (
                  <li key={area.slug}><Link to={carWashZonePath(area.slug)}>{area.name}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function CarWashPage({ arabic = false }) {
  const { areaSlug } = useParams();
  const area = localAreas.find(item => item.slug === (areaSlug ?? 'casablanca'));
  if (!area) return <NotFoundPage />;

  const hub = !areaSlug;
  const language = arabic ? 'ar' : 'fr';
  const locale = arabic ? 'ar-MA' : 'fr';
  const place = localAreaPhrase(area);
  const [profileKey, localNote] = carWashZones[area.slug];
  const profile = carWashProfiles[profileKey];
  const path = arabic ? CAR_WASH_AR_PATH : hub ? CAR_WASH_PATH : carWashZonePath(area.slug);
  const name = arabic ? `${CAR_WASH_AR_TITLE} بالدار البيضاء` : `${label} ${place}`;
  const metadata = carWashMetadata(area, profile, { arabic, hub });
  const alternates = hub ? serviceLocales[CAR_WASH_SLUG] : undefined;
  const breadcrumbs = arabic
    ? [{ name: 'الرئيسية', path: '/ar' }, { name: 'الخدمات', path: '/ar/services' }, { name: CAR_WASH_AR_TITLE, path }]
    : hub
      ? [{ name: 'Accueil', path: '/' }, { name: 'Services', path: '/services' }, { name: label, path }]
      : [...zoneBreadcrumbs(area), { name: label, path }];
  const faqs = carWashFaqs(area, profile, arabic, carWashPricing.quote[language], localNote);
  const business = buildOrganizationSchema();
  delete business.priceRange;
  delete business.hasOfferCatalog;
  const steps = arabic ? [
    { title: 'إرسال الصور وتأكيد المكان', desc: 'شارك نوع السيارة وصورها ووقت استرجاعها، ووضح مكان الوقوف وشروط الوصول.' },
    { title: 'تنظيف السيارة حسب المواد', desc: 'نختار طريقة مناسبة للطلاء والأقمشة، ونراجع إمكانية البخار أو الحقن والاستخراج حسب الحالة.' },
    { title: 'مراجعة النتيجة والتجفيف', desc: 'نفحص الأسطح المتفق عليها، ونوضح مدة التجفيف قبل استعمال المقاعد.' }
  ] : [
    { title: 'Cadrer le passage', desc: hub ? 'Envoyez l’adresse, le type de véhicule, les photos et l’heure de restitution souhaitée.' : localNote },
    { title: 'Nettoyer les zones convenues', desc: profile.process },
    { title: 'Vérifier les finitions', desc: 'Contrôlez l’état des textiles et des surfaces avec l’équipe. Les temps de séchage sont confirmés avant la restitution.' }
  ];

  return (
    <main className="service-detail-wrapper" lang={language} dir={arabic ? 'rtl' : 'ltr'}>
      <Seo {...metadata} path={path} canonicalPath={path} image={CAR_WASH_IMAGE} language={locale} alternates={alternates}
        structuredData={[
          business,
          buildWebPageSchema({ name, path, description: metadata.description, language: arabic ? 'ar-MA' : 'fr-MA' }),
          buildBreadcrumbSchema(breadcrumbs),
          buildServiceSchema({
            name, path, description: metadata.description, image: CAR_WASH_IMAGE,
            serviceType: arabic ? CAR_WASH_AR_TITLE : label,
            servedAreas: [{ '@type': area.group === 'pays' ? 'Country' : area.slug === 'casablanca' ? 'City' : 'Place', name: arabic ? 'الدار البيضاء' : area.name }]
          }),
          buildFaqSchema(faqs)
        ]} />

      <section className="service-detail-hero local-service-hero">
        <div className="container">
          <Breadcrumbs items={breadcrumbs} label={arabic ? 'مسار التنقل' : 'Fil d’Ariane'} />
          <div className="row align-items-center g-4 g-xl-5">
            <div className="col-lg-7">
              <h1 className="service-hero-title mb-3">{name}</h1>
              <p className="service-hero-desc mb-3">{arabic
                ? 'غسيل داخلي وخارجي للسيارات في مكان الوقوف المسموح به. أرسل تفاصيل السيارة والعنوان للحصول على عرض سعر مجاني.'
                : hub
                  ? 'Lavage auto à domicile et pressing intérieur sur une place privée autorisée à Casablanca. Envoyez des photos du véhicule pour cadrer le devis.'
                  : profile.intro}</p>
              <CarWashActions arabic={arabic} place={place} />
            </div>
            <div className="col-lg-5">
              <img src={resolveMediaPath(CAR_WASH_IMAGE)} srcSet={`${resolveMediaPath(CAR_WASH_IMAGE_SMALL)} 420w, ${resolveMediaPath(CAR_WASH_IMAGE)} 1200w`}
                sizes="(max-width: 991px) 94vw, 500px" className="img-fluid rounded-4 w-100" width="1200" height="800"
                alt={arabic ? 'فوهة حقن واستخراج لتنظيف مقعد سيارة من القماش' : 'Nettoyage d’un siège automobile en tissu avec un embout d’injection-extraction'}
                loading="eager" fetchPriority="high" decoding="async" />
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <h2 className="h3 fw-bold text-primary">{arabic ? 'تنظيف السيارة من الداخل والخارج' : 'Pressing auto et nettoyage intérieur ou extérieur'}</h2>
        <p>{arabic
          ? 'يشمل تنظيف السيارة في المنزل حسب الاتفاق شفط الأوساخ وغسل الموكيت والمقاعد. نعالج البقع والروائح ونراجع إمكانية تنظيف السقف والجلد وتعقيم المقصورة حسب الحالة والطلب. غسيل سيارات الشركات والأسطول يبرمج حسب عدد المركبات وساعات العمل.'
          : 'Le pressing auto peut combiner aspiration, shampouinage des sièges et tapis par injection-extraction et détachage de l’habitacle. Le nettoyage du plafonnier, le soin des plastiques ou du cuir et la désinfection vapeur sont étudiés sur demande, selon l’état et le support.'}</p>
        <p>{arabic
          ? 'يختار الفريق طريقة قليلة الاستهلاك للماء عندما تسمح حالة السيارة والموقع بذلك. نؤكد إذن الوقوف وطريقة جمع الماء قبل العمل، خاصة في المواقف تحت الأرض.'
          : 'Un lavage vapeur ou à faible consommation d’eau est proposé si l’état du véhicule, les matériaux et le lieu le permettent. En parking couvert, confirmez l’autorisation, la ventilation et les conditions de récupération de l’eau.'}</p>
        <h3 className="h5 fw-bold mt-4">{arabic ? 'كيف تجهز السيارة ومكان الوقوف؟' : `Préparer le véhicule et le stationnement ${place}`}</h3>
        <ul>
          <li>{arabic ? 'أفرغ الأغراض الشخصية وأرسل صور المقاعد والأرضية والصندوق.' : 'Retirez les objets personnels et envoyez des photos des sièges, tapis et coffre.'}</li>
          <li>{arabic ? 'أرسل رقم مكان الوقوف والإذن واذكر إن كان الماء أو الكهرباء متاحاً.' : hub ? 'Donnez l’adresse et les conditions d’accès à la place privée ou au parking d’entreprise.' : localNote}</li>
          <li>{arabic ? 'أخبرنا بالبقع والمواد الحساسة ووقت استرجاع السيارة.' : hub ? 'Signalez les matières fragiles et l’heure de reprise du véhicule.' : profile.check}</li>
        </ul>
      </section>

      <CarWashPriceTable language={language} />
      <InterventionSteps title={arabic ? 'ثلاث مراحل لتنظيم الغسيل' : 'Trois étapes pour organiser le lavage'} steps={steps} />
      <LocalFaq title={arabic ? 'أسئلة عن غسيل السيارات في المنزل' : `Questions sur le lavage auto ${place}`} items={faqs} />

      {hub && !arabic && <ZoneDirectory />}
      {!hub && (
        <>
          <NearbyZones areas={describeZone(area).nearby.slice(0, 5)} title="Lavage voiture à domicile dans les zones voisines"
            areaPath={({ slug }) => carWashZonePath(slug)} />
          <section className="container pb-5">
            <h2 className="h4 fw-bold text-primary">Autres services {place}</h2>
            <ul className="silo-link-grid">
              {serviceKeys.map(slug => (
                <li key={slug}><Link to={canonicalServicePath(slug, area.slug)}>{serviceSemantics[slug].fr.name}</Link></li>
              ))}
            </ul>
            <Link to={CAR_WASH_PATH}>Toutes les zones de lavage auto à domicile</Link>
          </section>
        </>
      )}

      <section className="container pb-5">
        <h2 className="h4 fw-bold text-primary">{arabic ? 'خدمات تنظيف مرتبطة' : 'Services de nettoyage associés'}</h2>
        <ul className="silo-link-grid">
          <li><Link to={serviceLocales['canapes-tapis-moquettes'][arabic ? 'ar-MA' : 'fr-MA']}>
            {arabic ? 'تنظيف الكنب والسجاد بتقنية الحقن والاستخراج' : 'Nettoyage des canapés, tapis et moquettes par injection-extraction'}
          </Link></li>
          <li><Link to={serviceLocales['nettoyage-de-bureaux'][arabic ? 'ar-MA' : 'fr-MA']}>
            {arabic ? 'تنظيف المكاتب والشركات' : 'Nettoyage de bureaux et de locaux professionnels'}
          </Link></li>
        </ul>
        <a href="mailto:contact@emas.ma">contact@emas.ma</a>
      </section>
    </main>
  );
}
