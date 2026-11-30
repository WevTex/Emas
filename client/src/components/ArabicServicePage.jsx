import { Link } from 'react-router-dom';
import Seo from './Seo';
import { useSiteData } from '../context/SiteDataContext';
import { getServiceBySlug } from '../data/servicesData';
import { serviceLocales } from '../data/serviceLocales';
import { buildFaqSchema, buildServiceSchema, buildWebPageSchema } from '../seo/schemas';
import { optimizedPhoto } from '../utils/resolveMediaPath';

const language = 'ar-MA';

export default function ArabicServicePage({ slug, title, description, intro, sections, imageAlt, quote, faqTitle, faqs }) {
  const { content } = useSiteData();
  const alternates = serviceLocales[slug];
  const path = alternates[language];
  const [image] = getServiceBySlug(slug).images;
  const displayImage = `${import.meta.env.BASE_URL}${optimizedPhoto(image).slice(1)}`;
  const phone = (content.phone || '+212 725 57 25 50').replace(/\D/g, '');
  const message = encodeURIComponent(quote.message);
  const quoteUrl = `https://wa.me/${phone}?text=${message}`;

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
          buildWebPageSchema({ name: title, path, description, language }),
          buildServiceSchema({ name: title, path, description, image }),
          buildFaqSchema(faqs)
        ]}
      />
      <section className="inner-hero">
        <div className="container">
          <Link className="btn btn-sm btn-outline-light mb-3" to={alternates['fr-MA']} lang="fr-MA" hrefLang="fr-MA">
            Français
          </Link>
          <h1>{title}</h1>
          <p>{intro}</p>
          <a className="btn btn-light" href={quoteUrl}>اطلب عرض سعر عبر واتساب</a>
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
              <img className="img-fluid rounded mb-3" src={displayImage} alt={imageAlt} loading="lazy" />
              <section className="service-quote-box rounded-4 border p-4">
                <h2 className="h4">{quote.title}</h2>
                <p>{quote.text}</p>
                <a className="btn btn-emergency w-100" href={quoteUrl}>
                  اطلب عرض سعر عبر واتساب
                </a>
              </section>
            </div>
          </div>
        </div>
      </section>
      <section className="section light-area">
        <div className="container">
          <h2 className="section-title">{faqTitle}</h2>
          {faqs.map(({ q, a }) => (
            <details className="border rounded-3 bg-white p-3 mb-3" key={q}>
              <summary className="fw-semibold">{q}</summary>
              <p className="mt-2 mb-0">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
