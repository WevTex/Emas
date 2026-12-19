import { CAR_WASH_AR_PATH } from '../data/carWashService';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from './Seo';
import IndicativePricingTable from './IndicativePricingTable';
import { Breadcrumbs, InterventionSteps, LocalFaq } from './LocalPageSections';
import { getServiceBySlug } from '../data/servicesData';
import { serviceSemantics } from '../data/serviceSemantics';
import { arabicServiceFaqs, semanticMetadata } from '../seo/serviceSemantics';
import { localAreas, localServicePath } from '../data/localServiceAreas';
import { describeZone } from '../data/zoneEditorial';
import { serviceLocales } from '../data/serviceLocales';
import { guideCatalog, guidePath } from '../data/guideCatalog';
import { buildBreadcrumbSchema, buildFaqSchema, buildOrganizationSchema, buildServiceSchema, buildWebPageSchema } from '../seo/schemas';
import { responsiveImage } from '../utils/resolveMediaPath';
import { contactLinks, QUOTE_PHONE, trackConversion } from '../utils/contactLinks';

const language = 'ar-MA';

const arabicStepsTemplate = (serviceTitle) => [
  {
    title: 'تحديد الطلب ومراجعة ظروف الولوج',
    desc: `أرسل الحي والمساحة والصور لهذه الخدمة (${serviceTitle}) لتأكيد الطريقة والمعدات المناسبة.`
  },
  {
    title: 'حماية المكان والتنظيف المهني',
    desc: 'يقوم الفريق بحماية الأسطح الحساسة ثم تنفيذ مراحل التنظيف وإزالة الأوساخ بالمنظفات الملائمة.'
  },
  {
    title: 'المراقبة النهائية وتسليم الفضاء',
    desc: 'فحص دقيق لجميع الزوايا والأسطح معكم قبل إنهاء التدخل لضمان جودة النتيجة.'
  }
];

const arabicGuarantees = [
  { icon: 'bi-shield-check', title: 'منظفات آمنة ومعتمدة', desc: 'اختيار مواد مخصصة للرخام والخشب والزجاج والأقمشة دون إتلاف الأسطح.' },
  { icon: 'bi-tools', title: 'معدات احترافية حديثة', desc: 'آلات حقن واستخراج، جلي ميكانيكي، ومياه نقية للواجهات والارتفاعات.' },
  { icon: 'bi-clock-history', title: 'التزام بالمواعيد والمرونة', desc: 'تدخل 7/7 حسب أوقاتكم المفضلة للمنازل والشركات.' },
  { icon: 'bi-stars', title: 'مراقبة جودة صارمة', desc: 'مراجعة نهائية شاملة قبل مغادرة الفريق مع عرض سعر مجاني حسب المساحة.' }
];

const arabicSiblingServices = [
  ['femme-de-menage', 'عاملة نظافة منزلية'],
  ['grand-menage', 'تنظيف عميق للمنازل'],
  ['nettoyage-de-vitres', 'تنظيف الزجاج والواجهات'],
  ['canapes-tapis-moquettes', 'تنظيف الكنب والزرابي والموكيت'],
  ['nettoyage-fin-de-chantier', 'التنظيف بعد البناء والأشغال'],
  ['traitement-cristallisation-des-sols', 'جلي الرخام ومعالجة الأرضيات'],
  ['nettoyage-de-bureaux', 'تنظيف المكاتب والشركات'],
  ['nettoyage-panneaux-solaires', 'تنظيف الألواح الشمسية']
];

export default function ArabicServicePage({ slug, title, description, intro, sections, imageAlt, quote, faqTitle, faqs }) {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const alternates = serviceLocales[slug];
  const path = alternates[language];
  const term = serviceSemantics[slug]?.ar;
  const casablanca = localAreas.find((area) => area.slug === 'casablanca');
  const metadata = term ? semanticMetadata(term, casablanca, true) : { title, description };
  const nearby = describeZone(casablanca).nearby;
  const service = getServiceBySlug(slug);
  const images = service?.images?.length ? service.images : ['/3.webp'];
  const currentImg = images[activeImgIndex] || images[0];
  const imgProps = responsiveImage(currentImg, '', '(max-width: 991px) 92vw, 460px');
  const { telephone, whatsapp } = contactLinks(QUOTE_PHONE);
  const quoteUrl = whatsapp(quote.message.replace('عرض سعر', 'عرضاً مجانياً'));

  const breadcrumbs = [
    { name: 'الرئيسية', path: '/ar' },
    { name: 'خدمات التنظيف', path: '/ar#arabic-home-services' },
    { name: title, path }
  ];
  const items = term ? arabicServiceFaqs(term) : [
    { q: 'هل يمكن ترتيب تدخل سريع بالدار البيضاء؟', a: `اتصل بنا وأرسل العنوان والموعد المطلوب لهذه الخدمة: ${title}. نتحقق من إمكانية الوصول وتوفر الفريق والمعدات قبل تأكيد الموعد (الأسعار ابتداءً من 150 درهم حسب الخدمة).` },
    ...faqs.slice(0, 3)
  ];

  const openQuickBook = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    window.dispatchEvent(
      new CustomEvent('cmpf-open-book-panel', {
        detail: { service: title }
      })
    );
  };

  const prevImage = () => setActiveImgIndex((prev) => (prev - 1 + images.length) % images.length);
  const nextImage = () => setActiveImgIndex((prev) => (prev + 1) % images.length);
  const matchingGuides = guideCatalog.filter((guide) => guide.service === slug);
  const otherArabicServices = arabicSiblingServices.filter(([itemSlug]) => itemSlug !== slug);

  return (
    <main lang={language} dir="rtl" className="service-detail-wrapper">
      <Seo
        title={metadata.title}
        description={metadata.description}
        path={path}
        language={language}
        alternates={alternates}
        image={images[0]}
        structuredData={[
          buildOrganizationSchema(),
          buildBreadcrumbSchema(breadcrumbs),
          buildWebPageSchema({ name: title, path, description: metadata.description, language }),
          buildServiceSchema({ name: title, path, description: metadata.description, image: images[0], serviceSlug: slug, language }),
          buildFaqSchema(items)
        ]}
      />

      <section className="service-detail-hero">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <Breadcrumbs items={breadcrumbs} label="مسار التنقل" light />
            <Link className="btn btn-sm btn-outline-light" to={alternates['fr-MA']} lang="fr-MA" hrefLang="fr-MA">
              Français
            </Link>
          </div>
          <div className="row align-items-center g-4 g-xl-5">
            <div className="col-lg-7">
              <span className="service-hero-badge mb-3 d-inline-flex align-items-center gap-2">
                <i className={`bi ${service?.icon || 'bi-stars'}`} aria-hidden="true" />
                <span>خدمة تنظيف احترافية بالدار البيضاء</span>
              </span>
              <h1 className="service-hero-title mb-3">{title}</h1>
              <p className="lead mb-4">{intro}</p>
              <div className="d-flex flex-wrap gap-2 mb-4">
                <button type="button" className="btn btn-emergency rounded-pill px-4 fw-bold d-inline-flex align-items-center gap-2" onClick={openQuickBook}>
                  <i className="bi bi-file-earmark-text-fill" /> اطلب عرض سعر مجاني
                </button>
                <a className="btn btn-light rounded-pill px-4 fw-bold d-inline-flex align-items-center gap-2" href={quoteUrl} onClick={() => trackConversion('whatsapp_ar_service')}>
                  <i className="bi bi-whatsapp text-success" /> واتساب مباشر
                </a>
                <a className="btn btn-outline-light rounded-pill px-4 d-inline-flex align-items-center gap-2" href={telephone} onClick={() => trackConversion('call_ar_service')}>
                  <i className="bi bi-telephone-fill" /> <bdi dir="ltr">07 25 57 25 50</bdi>
                </a>
              </div>
              <div className="service-highlights-grid">
                <div className="service-highlight-chip gap-2"><i className="bi bi-check-circle-fill text-success" /><span>فحص وملاءمة للأسطح الحساسة</span></div>
                <div className="service-highlight-chip gap-2"><i className="bi bi-check-circle-fill text-success" /><span>معدات مهنية ومنظفات فعالة</span></div>
                <div className="service-highlight-chip gap-2"><i className="bi bi-check-circle-fill text-success" /><span>تدخل 7/7 بالدار البيضاء والنواحي</span></div>
                <div className="service-highlight-chip gap-2"><i className="bi bi-check-circle-fill text-success" /><span>عرض سعر مجاني حسب المساحة</span></div>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="service-detail-gallery-card">
                <div className="service-detail-img-container">
                  <img
                    {...imgProps}
                    alt={`${imageAlt} - ${activeImgIndex + 1}`}
                    className="service-detail-main-img"
                    width="800"
                    height="600"
                    loading="eager"
                    fetchPriority="high"
                    decoding="sync"
                  />
                  <div className="service-detail-badge-count" dir="ltr">
                    {activeImgIndex + 1} / {images.length}
                  </div>
                  {images.length > 1 && (
                    <>
                      <button type="button" className="service-gallery-nav service-gallery-prev" onClick={prevImage} aria-label="الصورة السابقة">
                        <i className="bi bi-chevron-left" />
                      </button>
                      <button type="button" className="service-gallery-nav service-gallery-next" onClick={nextImage} aria-label="الصورة التالية">
                        <i className="bi bi-chevron-right" />
                      </button>
                    </>
                  )}
                </div>
                {images.length > 1 && (
                  <div className="service-detail-thumbs">
                    {images.map((img, i) => (
                      <button
                        key={img}
                        type="button"
                        className={`service-thumb-btn ${i === activeImgIndex ? 'active' : ''}`}
                        onClick={() => setActiveImgIndex(i)}
                        aria-label={`عرض الصورة ${i + 1}`}
                      >
                        <img src={responsiveImage(img).src} alt={`${imageAlt} ${i + 1}`} width="80" height="60" loading="lazy" decoding="async" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white py-5">
        <div className="container">
          <div className="row g-4 align-items-start">
            <div className="col-lg-8">
              <span className="badge px-3 py-2 rounded-pill mb-2" style={{ background: '#e1f2ff', color: '#04508d', fontWeight: 700 }}>
                خبرة وجودة تنفيذ
              </span>
              <h2 className="section-title text-start mb-3">تفاصيل خدمة {title}</h2>
              {term && (
                <div className="mt-3">
                  <h3 className="h5 fw-bold">{term.variation}</h3>
                  <p>{term.detail}</p>
                  <p>{term.equipment}</p>
                </div>
              )}
              {sections.map(({ title: heading, text }, index) => (
                <section className={index > 0 ? 'mt-4' : 'mt-2'} key={heading}>
                  <h3 className="h5 fw-bold">{heading}</h3>
                  <p style={{ lineHeight: 1.8 }}>{text}</p>
                </section>
              ))}
            </div>
            <div className="col-lg-4">
              <section
                className="service-quote-box rounded-4 p-4 text-center shadow-sm"
                style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e6f4fe 100%)', border: '1.5px solid #bae3ff' }}
              >
                <i className="bi bi-file-earmark-text text-primary" style={{ fontSize: '2.5rem' }} />
                <h2 className="h4 fw-bold mt-2" style={{ color: '#04508d' }}>{quote.title}</h2>
                <p className="small text-secondary mb-3">{quote.text}</p>
                <div className="d-grid gap-2">
                  <button type="button" className="btn btn-emergency rounded-pill fw-bold" onClick={openQuickBook}>
                    طلب عرض سعر مخصص
                  </button>
                  <a className="btn btn-success rounded-pill fw-bold" href={quoteUrl} onClick={() => trackConversion('whatsapp_ar_service_box')}>
                    <i className="bi bi-whatsapp me-1" /> اطلب عرضاً مجانياً عبر واتساب
                  </a>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>

      <section className="section py-5 bg-light">
        <div className="container">
          <div className="text-center mb-4">
            <span className="badge px-3 py-2 rounded-pill mb-2" style={{ background: '#e1f2ff', color: '#04508d', fontWeight: 700 }}>
              معاييرنا المهنية
            </span>
            <h2 className="section-title">لماذا تختار إيماس لخدمة {title}؟</h2>
          </div>
          <div className="row g-4">
            {arabicGuarantees.map((item) => (
              <div className="col-md-6 col-lg-3" key={item.title}>
                <div className="service-equipment-card h-100 text-center">
                  <div className="equipment-icon-bubble mx-auto mb-3">
                    <i className={`bi ${item.icon}`} />
                  </div>
                  <h3 className="h5 fw-bold mb-2" style={{ color: '#04508d' }}>{item.title}</h3>
                  <p className="small text-muted mb-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <InterventionSteps title="مراحل التنفيذ في ثلاث خطوات" steps={arabicStepsTemplate(title)} />

      <IndicativePricingTable
        heading={`ما التقدير المبدئي لخدمة «${title}» في الدار البيضاء؟`}
        services={[{ ...service, title }]}
        individual
        language="ar"
      />

      <LocalFaq title={faqTitle} items={items} />

      {['canapes-tapis-moquettes', 'nettoyage-de-bureaux'].includes(slug) && (
        <aside className="container pb-4">
          <Link to={CAR_WASH_AR_PATH}>{slug === 'canapes-tapis-moquettes'
            ? 'تنظيف مقاعد السيارة بالحقن والاستخراج'
            : 'غسيل سيارات الشركات والأسطول في مقر العمل'}</Link>
        </aside>
      )}

      {matchingGuides.length > 0 && (
        <section className="container pb-4">
          <div className="p-4 bg-light rounded-4 border">
            <h2 className="h5 fw-bold text-primary mb-2">أدلة ومقارنات أسعار ذات صلة (بالفرنسية)</h2>
            <ul className="mb-0">
              {matchingGuides.map((guide) => (
                <li key={guide.slug}>
                  <Link to={guidePath(guide.slug)} hrefLang="fr-MA">{guide.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="container py-5">
        <h2 className="h4 fw-bold text-primary mb-3">خدمات تنظيف أخرى متوفرة بالدار البيضاء</h2>
        <div className="row g-3">
          {otherArabicServices.map(([otherSlug, otherTitle]) => {
            const otherService = getServiceBySlug(otherSlug);
            const otherImg = otherService?.images?.[0] || '/3.webp';
            return (
              <div className="col-sm-6 col-lg-3" key={otherSlug}>
                <div className="home-service-card h-100">
                  <img
                    src={responsiveImage(otherImg).src}
                    alt={otherTitle}
                    width="400"
                    height="250"
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: '150px', objectFit: 'cover' }}
                  />
                  <div className="p-3">
                    <h3 className="h6 fw-bold mb-0">
                      <Link to={serviceLocales[otherSlug][language]} className="home-service-title">
                        <span>{otherTitle}</span>
                        <i className="bi bi-arrow-right" aria-hidden="true" />
                      </Link>
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <section className="container pb-5">
        <h2 className="h4 fw-bold text-primary">هذه الخدمة في الأحياء المجاورة (بالفرنسية)</h2>
        <ul className="silo-link-grid">
          {nearby.map((area) => (
            <li key={area.slug}>
              <Link to={localServicePath(slug, area.slug)} lang="fr-MA" hrefLang="fr-MA">{area.name}</Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
