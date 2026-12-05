import { Link } from 'react-router-dom';
import Seo from './Seo';
import { Breadcrumbs, LocalFaq } from './LocalPageSections';
import { getServiceBySlug } from '../data/servicesData';
import { serviceLocales } from '../data/serviceLocales';
import { buildBreadcrumbSchema, buildFaqSchema, buildOrganizationSchema, buildServiceSchema, buildWebPageSchema } from '../seo/schemas';
import { responsiveImage } from '../utils/resolveMediaPath';
import { contactLinks, QUOTE_PHONE } from '../utils/contactLinks';

const language = 'ar-MA';

export default function ArabicServicePage({ slug, title, description, intro, sections, imageAlt, quote, faqTitle, faqs }) {
  const alternates = serviceLocales[slug];
  const path = alternates[language];
  const [image] = getServiceBySlug(slug).images;
  const imgProps = responsiveImage(image, '', '(max-width: 991px) 92vw, 400px');
  const { telephone, whatsapp } = contactLinks(QUOTE_PHONE);
  const quoteUrl = whatsapp(quote.message.replace('عرض سعر', 'عرضاً مجانياً'));
  const breadcrumbs = [
    { name: 'الرئيسية', path: '/ar' },
    { name: 'الدار البيضاء', path: '/zones/casablanca' },
    { name: title, path }
  ];
  const items = [
    { q: 'هل يمكن ترتيب تدخل سريع بالدار البيضاء؟', a: `اتصل بنا وأرسل العنوان والموعد المطلوب لهذه الخدمة: ${title}. نتحقق من إمكانية الوصول وتوفر الفريق والمعدات قبل تأكيد الموعد.` },
    ...faqs.slice(0, 3)
  ];

  return (
    <main lang={language} dir="rtl">
      <Seo
        title={title}
        description={description}
        path={path}
        language={language}
        alternates={alternates}
        image={image}
        structuredData={[
          buildOrganizationSchema(),
          buildBreadcrumbSchema(breadcrumbs),
          buildWebPageSchema({ name: title, path, description, language }),
          buildServiceSchema({ name: title, path, description, image }),
          buildFaqSchema(items)
        ]}
      />
      <section className="inner-hero">
        <div className="container">
          <Breadcrumbs items={breadcrumbs} label="مسار التنقل" />
          <Link className="btn btn-sm btn-outline-light mb-3" to={alternates['fr-MA']} lang="fr-MA" hrefLang="fr-MA">
            Français
          </Link>
          <h1>{title}</h1>
          <p>{intro}</p>
          <div className="d-flex flex-wrap gap-2">
            <a className="btn btn-outline-light" href={telephone}>اتصل لطلب عرض مجاني · <bdi>07 25 57 25 50</bdi></a>
            <a className="btn btn-light" href={quoteUrl}>اطلب عرضاً مجانياً عبر واتساب</a>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="row g-4 align-items-start">
            <div className="col-lg-8">
              {sections.map(({ title: heading, text }, index) => (
                <section className={index > 0 ? 'mt-4' : undefined} key={heading}>
                  <h2 className="h4">{heading}</h2>
                  <p>{text}</p>
                </section>
              ))}
            </div>
            <div className="col-lg-4">
              <img className="img-fluid rounded mb-3" {...imgProps} alt={imageAlt} loading="lazy" decoding="async" />
              <section className="service-quote-box rounded-4 border p-4">
                <h2 className="h4">{quote.title}</h2>
                <p>{quote.text}</p>
                <a className="btn btn-emergency w-100" href={quoteUrl}>
                  اطلب عرضاً مجانياً عبر واتساب
                </a>
              </section>
            </div>
          </div>
        </div>
      </section>
      <LocalFaq title={faqTitle} items={items} />
    </main>
  );
}
