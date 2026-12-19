import { CAR_WASH_AR_PATH, CAR_WASH_AR_TITLE } from '../data/carWashService';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { Breadcrumbs } from '../components/LocalPageSections';
import { useSiteData } from '../context/SiteDataContext';
import { guidePath } from '../data/guideCatalog';
import { sectionLocales } from '../data/pageLocales';
import { serviceLocales } from '../data/serviceLocales';
import { serviceSemantics } from '../data/serviceSemantics';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../seo/schemas';
import { contactLinks, QUOTE_PHONE, trackConversion } from '../utils/contactLinks';

const pages = {
  services: {
    title: 'خدمات التنظيف بالدار البيضاء',
    description: 'تعرف على خدمات إيماس لتنظيف المنازل والمكاتب والزجاج والمفروشات والألواح الشمسية بالدار البيضاء والنواحي، واطلب عرض سعر مجاني.'
  },
  contact: {
    title: 'اتصل بإيماس للتنظيف بالدار البيضاء',
    description: 'تواصل مع إيماس بالهاتف أو واتساب لتنظيم خدمة التنظيف بالدار البيضاء والنواحي. عرض سعر مجاني حسب المساحة وحالة المكان.'
  },
  blog: {
    title: 'أدلة التنظيف والصيانة بالدار البيضاء',
    description: 'أدلة إيماس حول تنظيف الزجاج والمفروشات والمكاتب، ومقارنة خدمات التنظيف بالدار البيضاء. المقالات متوفرة باللغة الفرنسية.'
  }
};

function Guides() {
  const { apiBaseUrl } = useSiteData();
  const [posts, setPosts] = useState(null);
  const [postsError, setPostsError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${apiBaseUrl}/api/posts`, { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Blog unavailable');
        return response.json();
      })
      .then(items => {
        if (!Array.isArray(items)) throw new TypeError('Invalid blog response');
        if (!controller.signal.aborted) setPosts(items);
      })
      .catch(() => {
        if (!controller.signal.aborted) setPostsError(true);
      });
    return () => controller.abort();
  }, [apiBaseUrl]);

  return (
    <section className="container py-5">
      <h2 className="h3 fw-bold text-primary">أحدث الأدلة بالفرنسية</h2>
      {postsError && <p role="alert">المقالات غير متاحة مؤقتاً.</p>}
      {!postsError && posts === null && <p role="status">جارٍ تحميل المقالات…</p>}
      {posts?.length === 0 && <p>لا توجد مقالات منشورة.</p>}
      <ul className="silo-link-grid">
        {(posts ?? []).map(({ slug, title }) => (
          <li key={slug}><Link to={guidePath(slug)} lang="fr" hrefLang="fr-MA">{title}</Link></li>
        ))}
      </ul>
    </section>
  );
}

export default function ArabicSectionPage({ section }) {
  const { title, description } = pages[section];
  const alternates = sectionLocales[section];
  const path = alternates['ar-MA'];
  const breadcrumbs = [{ name: 'الرئيسية', path: '/ar' }, { name: title, path }];
  const { telephone, whatsapp } = contactLinks(QUOTE_PHONE);
  const quote = whatsapp('السلام عليكم، أود طلب عرض سعر مجاني لخدمة تنظيف بالدار البيضاء.');

  return (
    <main lang="ar" dir="rtl">
      <Seo title={title} description={description} path={path} language="ar-MA" alternates={alternates}
        structuredData={[buildWebPageSchema({ name: title, path, description, language: 'ar-MA' }), buildBreadcrumbSchema(breadcrumbs)]} />
      <section className="local-silo-hero">
        <div className="container">
          <Breadcrumbs items={breadcrumbs} label="مسار التنقل" />
          <h1 className="mw-100">{title}</h1>
          <p className="lead">{description}</p>
          <div className="local-service-actions">
            <a className="btn btn-primary fw-semibold" href={telephone} onClick={() => trackConversion('call_ar_section')}>
              <i className="bi bi-telephone-fill" aria-hidden="true" /> اتصل لطلب عرض سعر <bdi dir="ltr">07 25 57 25 50</bdi>
            </a>
            <a className="btn btn-success fw-semibold" href={quote} onClick={() => trackConversion('whatsapp_ar_section')}>
              <i className="bi bi-whatsapp" aria-hidden="true" /> عرض سعر مجاني عبر واتساب
            </a>
          </div>
        </div>
      </section>
      {section === 'services' && (
        <section className="container py-5">
          <h2 className="h3 fw-bold text-primary">اختر خدمة التنظيف</h2>
          <ul className="silo-link-grid">
            <li><Link to={CAR_WASH_AR_PATH}>{CAR_WASH_AR_TITLE}</Link></li>
            {Object.entries(serviceSemantics).map(([slug, { ar }]) => (
              <li key={slug}><Link to={serviceLocales[slug]['ar-MA']}>{ar.name}</Link></li>
            ))}
          </ul>
        </section>
      )}
      {section === 'contact' && (
        <section className="container py-5">
          <h2 className="h3 fw-bold text-primary">ما المعلومات المطلوبة لعرض السعر؟</h2>
          <p>أرسل اسم الحي، نوع التنظيف، المساحة التقريبية والتاريخ المطلوب. إذا أمكن، أرفق صوراً للسطح أو المكان لتوضيح المطلوب.</p>
          <Link to="/ar/services">اطّلع على خدمات التنظيف</Link>
        </section>
      )}
      {section === 'blog' && <Guides />}
    </main>
  );
}
