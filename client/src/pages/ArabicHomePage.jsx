import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import ServiceCardImage from '../components/ServiceCardImage';
import CarWashServiceCard from '../components/CarWashServiceCard';
import { CAR_WASH_AR_PATH, CAR_WASH_AR_TITLE } from '../data/carWashService';
import IndicativePricingTable from '../components/IndicativePricingTable';
import ChantiersSection from '../components/ChantiersSection';
import { useSiteData } from '../context/SiteDataContext';
import { homeLocales } from '../data/homeLocales';
import { serviceLocales } from '../data/serviceLocales';
import { getServiceBySlug, getServiceSlug } from '../data/servicesData';
import { specializedServiceCatalog } from '../data/specializedServiceCatalog';
import { serviceAreaGroups } from '../data/localServiceAreas';
import { guideCatalog, guidePath } from '../data/guideCatalog';
import { buildFaqSchema, buildOrganizationSchema, buildWebPageSchema, buildWebsiteSchema } from '../seo/schemas';
import { trackConversion } from '../utils/contactLinks';
import { optimizedPhoto, resolveMediaPath, responsiveImage } from '../utils/resolveMediaPath';

const language = 'ar-MA';
const path = homeLocales[language];
const title = 'شركة تنظيف بالدار البيضاء: منازل ومكاتب';
const description = 'إيماس شركة نظافة بالدار البيضاء وضواحيها. تنظيف المنازل والمكاتب والمحلات والزجاج وبعد الأشغال. اطلب عرض سعر حسب المساحة والحي عبر الهاتف أو واتساب.';

const arabicServices = [
  ['femme-de-menage', 'عاملة نظافة منزلية', 'تنظيف الشقق والفيلات بزيارة واحدة أو بشكل منتظم حسب حاجتك.'],
  ['nettoyage-de-vitres', 'تنظيف الزجاج والواجهات', 'غسيل النوافذ والزجاج وواجهات المحلات حسب الارتفاع وإمكانية الوصول.'],
  ['canapes-tapis-moquettes', 'تنظيف الكنب والزرابي والموكيت', 'غسيل الصالونات والزرابي وتنظيف المفروشات حسب نوع القماش والبقع.'],
  ['grand-menage', 'تنظيف عميق للمنازل', 'تنظيف شامل للمطبخ والحمامات والغرف، قبل الانتقال أو بعده.'],
  ['nettoyage-fin-de-chantier', 'التنظيف بعد البناء والأشغال', 'تنظيف الغبار وآثار الأشغال قبل تسليم الشقة أو المقر، حسب نوع السطح.'],
  ['traitement-cristallisation-des-sols', 'جلي الرخام ومعالجة الأرضيات', 'تنظيف وتلميع الأرضيات وتحديد المعالجة المناسبة لنوع السطح وحالته.'],
  ['nettoyage-de-bureaux', 'تنظيف المكاتب والشركات', 'عقود صيانة دورية للمكاتب والمرافق المشتركة حسب أوقات العمل.'],
  ['nettoyage-panneaux-solaires', 'تنظيف الألواح الشمسية', 'تنظيف سطح الألواح في المنازل والمواقع المهنية بعد تقييم طريقة الوصول.'],
  ['nettoyage-de-commerces', 'تنظيف المحلات التجارية', 'تنظيف قاعات العرض ومناطق الاستقبال والمرافق حسب أوقات فتح المحل.'],
  ['nettoyage-industriel', 'التنظيف الصناعي', 'تنظيف الورش والمخازن ومناطق العمل حسب قواعد السلامة في الموقع.'],
  ['nettoyage-parties-communes', 'تنظيف الأجزاء المشتركة', 'صيانة المداخل والسلالم والمصاعد حسب برنامج يتفق عليه مع إدارة الإقامة.'],
  ['nettoyage-evenementiel', 'تنظيف أماكن المناسبات', 'تجهيز القاعات وتنظيفها قبل المناسبة أو بعدها حسب موعد تسليم المكان.']
];

const arabicAreaGroupLabels = {
  'Casablanca et Maroc': 'الدار البيضاء والمغرب',
  'Quartiers centraux et ouest': 'الأحياء الوسطى والغربية',
  'Quartiers sud, résidentiels et d’affaires': 'أحياء الجنوب والأعمال',
  'Quartiers est et industriels': 'الأحياء الشرقية والصناعية',
  'Grand Casablanca et littoral': 'الدار البيضاء الكبرى والساحل',
  'Villes et communes voisines': 'المدن والجماعات المجاورة'
};

const arabicStats = [
  { label: 'مساحة منظفة', value: '1200+', icon: 'bi bi-stars' },
  { label: 'تدخل شهري', value: '350+', icon: 'bi bi-calendar-check' },
  { label: 'عامل مؤهل', value: '80+', icon: 'bi bi-people-fill' },
  { label: 'رضا العملاء', value: '98%', icon: 'bi bi-hand-thumbs-up-fill' }
];

const arabicReviews = [
  {
    name: 'عميل منزلي',
    role: 'تنظيف عميق للمنزل',
    text: 'فريق ملتزم بالموعد، عمل متقن ومنزل نظيف بالكامل بعد انتهاء التدخل.'
  },
  {
    name: 'مسؤول مكتب',
    role: 'صيانة وتنظيف مهني',
    text: 'تحافظ شركة إيماس للتنظيف على نظافة مقراتنا بانتظام وسرية تامة واهتمام بالتفاصيل.'
  },
  {
    name: 'شريك سنديك',
    role: 'تنظيف الأجزاء المشتركة',
    text: 'خدمة موثوقة للمداخل والسلالم والزجاج والمرائب، والساكنة تلاحظ الفرق باستمرار.'
  }
];

const faqs = [
  { q: 'كيف أطلب عرضاً مجانياً للتنظيف في الدار البيضاء؟', a: 'أرسل المساحة وحالة المكان ونوع الخدمة وعدد الزيارات، وأرفق صوراً لتوضيح الأعمال المطلوبة وسهولة الوصول (الأسعار ابتداءً من 150 درهم).' },
  { q: 'كيف أختار شركة نظافة قريبة مني؟', a: 'اسأل أولاً عن إمكانية التدخل في حيك، ثم تحقق مما يشمله العرض من مهام ومعدات وعدد زيارات. بالنسبة للتنظيف المنتظم، اتفق على الجدول وطريقة متابعة الخدمة.' },
  { q: 'هل يمكن طلب تنظيف مستعجل في الدار البيضاء؟', a: 'اتصل بنا واذكر عنوان المكان وطبيعة التنظيف والوقت المطلوب. نؤكد لك أقرب موعد متاح حسب الحي ونوع التدخل.' },
  { q: 'هل توفرون عقود تنظيف دورية للشركات والمكاتب؟', a: 'نعد عقود صيانة مخصصة للمكاتب والمحلات والأجزاء المشتركة حسب أوقات العمل وعدد الغرف والمرافق.' },
  { q: 'هل تتدخلون للأفراد ومواقع البناء على حد سواء؟', a: 'يمكنكم طلب تنظيف منزلي، تنظيف عميق، غسيل الزجاج، أو التنظيف بعد الأشغال قبل تسليم السكن أو المقر.' },
  { q: 'هل يمكن طلب خدمات التنظيف خارج الدار البيضاء؟', a: 'أرسل اسم المدينة أو الجماعة والعنوان ونوع الخدمة. نتحقق من إمكانية التدخل في منطقتك قبل تحديد الموعد وإعداد العرض.' }
];

export default function ArabicHomePage() {
  const { content, apiBaseUrl } = useSiteData();
  const phone = content.phone || '+212 725 57 25 50';
  const telephone = phone.replace(/[^\d+]/g, '');
  const whatsapp = phone.replace(/\D/g, '');
  const message = encodeURIComponent('السلام عليكم، أريد عرض سعر مجاني لخدمة التنظيف بالدار البيضاء. الحي ونوع المكان: ');

  const heroImage = content?.hero?.backgroundImage || 'hero.webp';
  const resolvedHeroImage = resolveMediaPath(optimizedPhoto(heroImage), apiBaseUrl);
  const isDefaultHero = resolvedHeroImage.endsWith('/hero.webp') || resolvedHeroImage === 'hero.webp';
  const mobileHeroImage = isDefaultHero ? resolveMediaPath('hero-mobile.webp') : resolvedHeroImage;

  const heroBackgrounds = useMemo(
    () => [
      {
        src: resolvedHeroImage,
        alt: 'تنظيف واجهة زجاجية بالدار البيضاء عبر فريق إيماس للتنظيف'
      },
      { src: resolveMediaPath('hero-2.webp'), alt: 'منزل عصري بواجهات زجاجية نظيفة في الدار البيضاء' },
      { src: resolveMediaPath('hero-3.webp'), alt: 'فيلا بواجهات ومسبح بعد التنظيف العميق' },
      { src: resolveMediaPath('hero-4.webp'), alt: 'مكاتب وشركات نظيفة بزجاج لامع بالدار البيضاء' }
    ],
    [resolvedHeroImage]
  );
  const [heroBgIndex, setHeroBgIndex] = useState(0);
  const activeHeroImage = heroBackgrounds[heroBgIndex];

  const prevHeroBg = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setHeroBgIndex((prev) => (prev - 1 + heroBackgrounds.length) % heroBackgrounds.length);
  };

  const nextHeroBg = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setHeroBgIndex((prev) => (prev + 1) % heroBackgrounds.length);
  };

  const openQuickBookPanel = (detail, event) => {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent('cmpf-open-book-panel', { detail }));
      document.dispatchEvent(new CustomEvent('cmpf-open-book-panel', { detail }));
    }, 0);
  };

  const leftFaqs = faqs.slice(0, Math.ceil(faqs.length / 2));
  const rightFaqs = faqs.slice(Math.ceil(faqs.length / 2));
  const [featuredReview, ...compactReviews] = arabicReviews;

  return (
    <>
      <Seo
        title={title}
        description={description}
        path={path}
        language={language}
        alternates={homeLocales}
        image="/hero.webp"
        structuredData={[
          buildOrganizationSchema(content),
          buildWebsiteSchema(),
          buildWebPageSchema({ name: title, path, description, language }),
          buildFaqSchema(faqs)
        ]}
      />
      <main lang={language} dir="rtl">
        <section className="hero-section">
          <picture>
            <source media="(max-width: 767.98px)" srcSet={heroBgIndex === 0 ? mobileHeroImage : activeHeroImage.src} />
            <img src={activeHeroImage.src} alt={activeHeroImage.alt} className="hero-background" width="1600" height="901" loading="eager" decoding="sync" fetchPriority="high" />
          </picture>
          <div className="hero-overlay" />

          <button
            type="button"
            className="hero-nav-btn hero-nav-prev"
            onClick={prevHeroBg}
            aria-label="الصورة السابقة"
          >
            <i className="bi bi-chevron-left" />
          </button>
          <button
            type="button"
            className="hero-nav-btn hero-nav-next"
            onClick={nextHeroBg}
            aria-label="الصورة التالية"
          >
            <i className="bi bi-chevron-right" />
          </button>

          <div className="container position-relative">
            <div className="hero-content">
              <Link to={homeLocales['fr-MA']} lang="fr-MA" hrefLang="fr-MA" className="btn btn-sm btn-outline-light mb-3">Français</Link>
              <h1>{title}</h1>
              <p>إيماس شركة تنظيف وصيانة في الدار البيضاء والنواحي للمنازل والشركات والمحلات ومواقع الأشغال، بزيارة واحدة أو بعقد صيانة منتظم (ابتداءً من 150 درهم).</p>
              <div className="hero-urgency-note">
                <i className="bi bi-stars" />
                <span>تنظيف سريع — مواعيد مرنة وعروض أسعار مجانية</span>
              </div>
              <div className="hero-actions-wrap">
                <a className="hero-action-btn hero-call-btn" href={`tel:${telephone}`} onClick={() => trackConversion('call_ar_hero')}>
                  <i className="bi bi-telephone-fill" />
                  <span>اتصل الآن: <bdi dir="ltr">07 25 57 25 50</bdi></span>
                </a>
                <a className="hero-action-btn hero-wa-btn" href={`https://wa.me/${whatsapp}?text=${message}`} target="_blank" rel="noreferrer" onClick={() => trackConversion('whatsapp_ar_hero')}>
                  <i className="bi bi-whatsapp" />
                  <span>واتساب: <bdi dir="ltr">07 25 57 25 50</bdi></span>
                </a>
              </div>
              <div className="hero-secondary-action d-flex flex-wrap gap-2 justify-content-center">
                <button
                  type="button"
                  className="btn btn-emergency fw-bold px-4 py-2 rounded-pill shadow-sm"
                  onClick={(e) => openQuickBookPanel({ title: 'طلب عرض سعر مجاني للتنظيف' }, e)}
                >
                  <i className="bi bi-file-earmark-text-fill me-1" /> اطلب عرض سعر مجاني
                </button>
                <a href="#arabic-home-services" className="btn btn-light">تصفح جميع الخدمات</a>
                <Link to={CAR_WASH_AR_PATH} className="btn btn-light">{CAR_WASH_AR_TITLE}</Link>
              </div>
            </div>
          </div>

          <div className="hero-bg-indicator">
            <div className="hero-bg-dots">
              {heroBackgrounds.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`hero-bg-dot ${i === heroBgIndex ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setHeroBgIndex(i);
                  }}
                  aria-label={`الانتقال إلى الصورة ${i + 1}`}
                />
              ))}
            </div>
            <span dir="ltr">{heroBgIndex + 1}/{heroBackgrounds.length}</span>
          </div>

          <div className="hero-wave" />
        </section>

        <div className="home-creative">
          <section className="section services-section" id="arabic-home-services" aria-labelledby="arabic-services-title">
            <div className="container">
              <div className="text-center mb-5">
                <span className="badge px-3 py-2 rounded-pill mb-2" style={{ background: '#e1f2ff', color: '#04508d', fontWeight: 700, fontSize: '0.85rem' }}>
                  <i className="bi bi-stars me-1" /> خدماتنا المهنية
                </span>
                <h2 className="section-title" id="arabic-services-title">خدمات التنظيف بالدار البيضاء</h2>
                <p className="section-copy mx-auto" style={{ maxWidth: '680px' }}>
                  تنظيف المنازل، صيانة المكاتب والمحلات التجارية، التنظيف الصناعي وما بعد البناء. اطلب تدخلاً لمرة واحدة أو عقد صيانة دوري حسب حاجيات مقرك.
                </p>
              </div>

              <div className="row g-4 mt-2">
                <CarWashServiceCard arabic />
                {arabicServices.map(([slug, label, summary], idx) => {
                  const arabicPath = serviceLocales[slug]?.[language];
                  const matchedService = getServiceBySlug(slug);
                  const fallbackObj = content.services?.find((s) => getServiceSlug(s) === slug);
                  const cardService = matchedService || fallbackObj || { slug, title: label, images: ['/services/bureaux-1.png'] };
                  return (
                    <div className="col-12 col-md-6 col-lg-4" key={slug}>
                      <div className="home-service-card h-100">
                        <ServiceCardImage service={{ ...cardService, title: label }} defaultIdx={idx} />
                        <div className="home-service-body">
                          <h3 className="m-0">
                            {arabicPath ? (
                              <Link to={arabicPath} hrefLang={language} className="home-service-title">
                                <span>{label}</span>
                                <i className="bi bi-arrow-right" aria-hidden="true" />
                              </Link>
                            ) : (
                              <Link to={`/services/${slug}`} hrefLang="fr-MA" className="home-service-title">
                                <span>
                                  {label}{' '}
                                  <span className="badge bg-light text-secondary border fw-normal ms-1" style={{ fontSize: '0.72rem' }}>تفاصيل بالفرنسية</span>
                                </span>
                                <i className="bi bi-arrow-right" aria-hidden="true" />
                              </Link>
                            )}
                          </h3>
                          <p>{summary}</p>
                          {!arabicPath && (
                            <Link to="/contact" className="d-inline-block small mt-2 fw-semibold">
                              اطلب عرض سعر مجاني
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="text-center mt-5">
                <Link to="/services" className="btn btn-emergency btn-lg px-5 py-3 shadow-sm rounded-pill fw-bold">
                  <i className="bi bi-grid-fill me-2" />
                  اكتشف جميع خدماتنا
                </Link>
              </div>
            </div>
          </section>

          <IndicativePricingTable
            heading="الأسعار التقديرية لخدمات التنظيف بالدار البيضاء (ابتداءً من)"
            services={[
              getServiceBySlug('grand-menage'),
              getServiceBySlug('nettoyage-fin-de-chantier'),
              getServiceBySlug('nettoyage-de-bureaux'),
              ...specializedServiceCatalog
            ]}
            language="ar"
          />

          <section className="section home-about-premium">
            <div className="container">
              <h2 className="section-title">شركتكم الموثوقة للتنظيف والصيانة</h2>
              <p className="home-about-lead text-center">
                ترافق شركة إيماس للتنظيف الأفراد وإدارات الإقامات (السنديك) والشركات في الدار البيضاء. لكل شقة أو فيلا أو مكتب أو مستودع، يوضح عرض السعر المساحات والمهام والدورية وظروف الولوج بكل شفافية.
              </p>
              <div className="row g-4 mt-2 align-items-stretch">
                <div className="col-lg-5">
                  <div className="about-photo-wrap h-100">
                    <img
                      src={isDefaultHero ? resolveMediaPath('hero-400w.webp') : resolvedHeroImage}
                      srcSet={isDefaultHero ? `${resolveMediaPath('hero-400w.webp')} 420w, ${resolveMediaPath('hero-mobile.webp')} 768w` : undefined}
                      sizes="(max-width: 991px) 92vw, 450px"
                      alt="فريق إيماس للتنظيف أثناء خدمة تنظيف احترافية بالدار البيضاء"
                      className="about-photo"
                      width="768"
                      height="512"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
                <div className="col-lg-7">
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="about-premium-card h-100">
                        <span className="about-badge">للمنازل</span>
                        <span className="about-card-icon"><i className="bi bi-house-check-fill" /></span>
                        <h3 className="about-card-title h5">تنظيف الشقق والفيلات</h3>
                        <p>خدمة مخصصة للشقق والفيلات: صيانة دورية، تنظيف عميق، تلميع الزجاج، غسيل الكنب وإعادة التأهيل الشاملة.</p>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="about-premium-card h-100">
                        <span className="about-badge">الفريق</span>
                        <span className="about-card-icon"><i className="bi bi-people-fill" /></span>
                        <h3 className="about-card-title h5">فريق محترف وعاملات نظافة</h3>
                        <p>عاملون وعاملات نظافة ذوو خبرة وموثوقية عالية، مدربون على احترام المواعيد ومعايير النظافة الدقيقة.</p>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="about-premium-card h-100">
                        <span className="about-badge">المعدات</span>
                        <span className="about-card-icon"><i className="bi bi-tools" /></span>
                        <h3 className="about-card-title h5">معدات وتجهيزات احترافية</h3>
                        <p>آلات متطورة: أجهزة الحقن والاستخراج للأقمشة، آلات جلي الرخام، مضخات الضغط العالي وعصي التنظيف للارتفاعات.</p>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="about-premium-card h-100">
                        <span className="about-badge">للشركات</span>
                        <span className="about-card-icon"><i className="bi bi-building-check" /></span>
                        <h3 className="about-card-title h5">المكاتب وأوراش البناء</h3>
                        <p>صيانة يومية أو أسبوعية لمقرات العمل والمحلات التجارية وتنظيف دقيق لما بعد البناء والترميم.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="ops-section" className="section cmpf-ops-section">
            <div className="container">
              <div className="row g-4 align-items-center">
                <div className="col-lg-7">
                  <h2 className="section-title text-start mb-3">فريق إيماس للتنظيف: تنظيم، جودة وموثوقية</h2>
                  <p className="section-copy mb-3">
                    تخطط إيماس للتنظيف لكل تدخل مسبقاً، مع تجهيز المنظفات المناسبة لكل سطح ومراقبة النتيجة النهائية.
                  </p>
                  <p className="section-copy mb-4">
                    يتدخل فريقنا بمنهجية وسرية تامة لتسليم فضاءات نظيفة ومريحة جاهزة للاستعمال.
                  </p>
                  <div className="row g-3">
                    <div className="col-sm-6">
                      <div className="ops-mini-card h-100">
                        <i className="bi bi-activity" />
                        <h3 className="ops-card-title h6">تخطيط واضح</h3>
                        <p>تنظيم الزيارات والمهام وفق جدولك الزمني وأولوياتك.</p>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="ops-mini-card h-100">
                        <i className="bi bi-stopwatch-fill" />
                        <h3 className="ops-card-title h6">تدخل سريع</h3>
                        <p>فرق جاهزة للزيارات المستعجلة أو عقود الصيانة المنتظمة.</p>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="ops-mini-card h-100">
                        <i className="bi bi-shield-check" />
                        <h3 className="ops-card-title h6">خدمة موثوقة</h3>
                        <p>طرق تنظيف آمنة، فحص نهائي دقيق واحترام كامل للممتلكات.</p>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="ops-mini-card h-100">
                        <i className="bi bi-people-fill" />
                        <h3 className="ops-card-title h6">فريق مؤطر</h3>
                        <p>عاملون مدربون وتحت إشراف ميداني لضمان نفس مستوى الجودة.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-lg-5">
                  <div className="ops-photo-grid">
                    <div className="ops-photo-main">
                      <img
                        {...responsiveImage('7.webp', '', '(max-width: 576px) 92vw, 300px')}
                        alt="فريق إيماس للتنظيف مع مكنسة كهربائية احترافية"
                        width="1200"
                        height="1600"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="ops-photo-small ops-photo-small-top">
                      <img
                        {...responsiveImage('1.webp', '', '(max-width: 576px) 45vw, 240px')}
                        alt="تنظيف دقيق وشامل للمطبخ والأسطح"
                        width="1280"
                        height="576"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="ops-photo-small ops-photo-small-bottom">
                      <img
                        {...responsiveImage('6.webp', '', '(max-width: 576px) 45vw, 240px')}
                        alt="تعقيم وتنظيف احترافي للأسطح والمكاتب"
                        width="720"
                        height="989"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="ops-photo-badge">
                      <span className="d-block">مراقبة الجودة</span>
                      <strong>7/7</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="section stats-band">
            <div className="container">
              <div className="stats-header text-center mb-4">
                <h2 className="section-title text-white mb-2">إيماس للتنظيف بالأرقام</h2>
                <p className="stats-subtitle mb-0">مؤشرات تعكس حجم التدخلات الميدانية وجودة الفرق ورضا عملائنا بالدار البيضاء.</p>
              </div>
              <div className="row g-4">
                {arabicStats.map((item) => (
                  <div className="col-6 col-lg-3" key={item.label}>
                    <div className="stat-card text-center h-100">
                      <div className="stat-icon-badge"><i className={item.icon} /></div>
                      <div className="stat-value" dir="ltr">{item.value}</div>
                      <div className="stat-label">{item.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="section reviews-creative-section">
            <div className="container">
              <h2 className="section-title">آراء وتجارب العملاء</h2>
              <p className="reviews-subtitle">
                <a href="https://www.google.com/maps/search/?api=1&amp;query=EMAS%20Nettoyage%20Casablanca" target="_blank" rel="noreferrer">
                  الاطلاع على تقييمات إيماس في خرائط جوجل
                </a>
              </p>
              <div className="reviews-studio mt-4">
                <article className="review-feature-card">
                  <div className="review-feature-top">
                    <div className="review-person-pill">
                      <div>
                        <h3 className="review-name h6">{featuredReview.name}</h3>
                        <span>{featuredReview.role}</span>
                      </div>
                    </div>
                  </div>
                  <p className="review-feature-text">"{featuredReview.text}"</p>
                </article>

                <div className="reviews-side-stack">
                  {compactReviews.map((person) => (
                    <article className="review-note-card" key={person.name}>
                      <div className="review-note-top">
                        <div>
                          <h3 className="review-name h6">{person.name}</h3>
                          <span>{person.role}</span>
                        </div>
                        <i className="bi bi-quote review-note-quote" />
                      </div>
                      <p>"{person.text}"</p>
                    </article>
                  ))}
                </div>

                <div className="reviews-quality-strip">
                  <span><i className="bi bi-stars" /> نظافة متقنة</span>
                  <span><i className="bi bi-clock-history" /> التزام بالمواعيد</span>
                  <span><i className="bi bi-shield-check" /> سرية وموثوقية</span>
                </div>
              </div>
            </div>
          </section>

          <section className="section light-area" aria-labelledby="arabic-home-faq">
            <div className="container">
              <h2 className="section-title" id="arabic-home-faq">الأسئلة الشائعة وعروض الأسعار</h2>
              <div className="row g-3 mt-2">
                <div className="col-md-6">
                  {leftFaqs.map((item, idx) => (
                    <details className="faq-item faq-clickable mb-3" key={item.q} open={idx === 0}>
                      <summary className="faq-toggle"><span>{item.q}</span></summary>
                      <p className="faq-answer">{item.a}</p>
                    </details>
                  ))}
                </div>
                <div className="col-md-6">
                  {rightFaqs.map((item) => (
                    <details className="faq-item faq-clickable mb-3" key={item.q}>
                      <summary className="faq-toggle"><span>{item.q}</span></summary>
                      <p className="faq-answer">{item.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="section silo-zone-section" aria-labelledby="arabic-home-areas">
            <div className="container">
              <h2 className="section-title" id="arabic-home-areas">مناطق التدخل بالدار البيضاء والنواحي</h2>
              <p className="text-center">اختر الحي أو المدينة للاطلاع على الخدمات المتوفرة وطلب عرض سعر مجاني.</p>
              <div className="row g-3 mt-3">
                {serviceAreaGroups.map(({ label, areas }) => (
                  <div className="col-md-6 col-lg-4" key={label}>
                    <div className="silo-zone-group h-100">
                      <h3 className="h6 fw-bold">{arabicAreaGroupLabels[label] || label}</h3>
                      <ul className="silo-link-grid">
                        {areas.map(({ slug, name }) => (
                          <li key={slug}><Link to={`/zones/${slug}`}>{name}</Link></li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <ChantiersSection language="ar" />

          <section className="container py-5">
            <h2 className="h3 fw-bold text-primary">أدلة ومقارنات لاختيار خدمة التنظيف المناسبة</h2>
            <p className="text-secondary small mb-3">مقالات عملية ومقارنات أسعار (بالفرنسية) لمساعدتكم في تحضير مشروع التنظيف:</p>
            <ul className="silo-link-grid">
              {guideCatalog.map(({ slug, title: guideTitle }) => (
                <li key={slug}><Link to={guidePath(slug)} hrefLang="fr-MA">{guideTitle}</Link></li>
              ))}
            </ul>
            <Link to="/blog">تصفح جميع الأدلة والمقالات</Link>
          </section>

          <section className="section">
            <div className="container">
              <h2 className="section-title">تنظيف المناسبات والفضاءات المهنية</h2>
              <div className="row g-4 mt-2">
                <div className="col-md-4"><div className="partner-card h-100"><h3 className="h5">المؤتمرات والمعارض</h3><p>فريق تنظيف قبل الافتتاح وأثناء الفعالية وبعد الإغلاق.</p></div></div>
                <div className="col-md-4"><div className="partner-card h-100"><h3 className="h5">التظاهرات الرياضية والثقافية</h3><p>تدبير النفايات، تعقيم المرافق الصحية والمساحات العمومية وإعادة تهيئة المكان.</p></div></div>
                <div className="col-md-4"><div className="partner-card h-100"><h3 className="h5">الأوراش والمقرات المهنية</h3><p>تنظيف تقني، إزالة الغبار الدقيق، الزجاج والأرضيات وتجهيز المكان قبل التسليم.</p></div></div>
              </div>
            </div>
          </section>

          <section className="section cta-band">
            <div className="container text-center">
              <h2>تواصل مع إيماس للتنظيف بالدار البيضاء</h2>
              <p className="mb-4">اطلب عرض سعر مجاني لمنزلك أو مكتبك أو ورش البناء (ابتداءً من 150 درهم).</p>
              <Link to="/contact" className="btn btn-emergency">
                طلب عرض سعر مجاني
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
