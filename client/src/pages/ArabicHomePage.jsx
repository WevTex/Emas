import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { useSiteData } from '../context/SiteDataContext';
import { homeLocales } from '../data/homeLocales';
import { serviceLocales } from '../data/serviceLocales';
import { buildFaqSchema, buildWebPageSchema } from '../seo/schemas';

const language = 'ar-MA';
const path = homeLocales[language];
const title = 'شركة تنظيف بالدار البيضاء';
const description = 'إيماس شركة نظافة بالدار البيضاء وضواحيها. تنظيف المنازل والمكاتب والمحلات والزجاج وبعد الأشغال. اطلب عرض سعر حسب المساحة والحي عبر الهاتف أو واتساب.';

const services = [
  ['femme-de-menage', 'عاملة نظافة منزلية', 'تنظيف الشقق والفيلات بزيارة واحدة أو بشكل منتظم حسب حاجتك.'],
  ['grand-menage', 'تنظيف عميق للمنازل', 'تنظيف شامل للمطبخ والحمامات والغرف، قبل الانتقال أو بعده.'],
  ['nettoyage-de-bureaux', 'تنظيف المكاتب والشركات', 'عقود صيانة دورية للمكاتب والمرافق المشتركة حسب أوقات العمل.'],
  ['nettoyage-de-vitres', 'تنظيف الزجاج والواجهات', 'غسيل النوافذ والزجاج وواجهات المحلات حسب الارتفاع وإمكانية الوصول.'],
  ['nettoyage-fin-de-chantier', 'التنظيف بعد البناء والأشغال', 'تنظيف الغبار وآثار الأشغال قبل تسليم الشقة أو المقر، حسب نوع السطح.'],
  ['canapes-tapis-moquettes', 'تنظيف الكنب والزرابي والموكيت', 'غسيل الصالونات والزرابي وتنظيف المفروشات حسب نوع القماش والبقع.'],
  ['traitement-cristallisation-des-sols', 'جلي الرخام ومعالجة الأرضيات', 'تنظيف وتلميع الأرضيات وتحديد المعالجة المناسبة لنوع السطح وحالته.'],
  ['nettoyage-panneaux-solaires', 'تنظيف الألواح الشمسية', 'تنظيف سطح الألواح في المنازل والمواقع المهنية بعد تقييم طريقة الوصول.'],
  ['nettoyage-de-commerces', 'تنظيف المحلات التجارية', 'تنظيف قاعات العرض ومناطق الاستقبال والمرافق حسب أوقات فتح المحل.'],
  ['nettoyage-industriel', 'التنظيف الصناعي', 'تنظيف الورش والمخازن ومناطق العمل حسب قواعد السلامة في الموقع.'],
  ['nettoyage-parties-communes', 'تنظيف الأجزاء المشتركة', 'صيانة المداخل والسلالم والمصاعد حسب برنامج يتفق عليه مع إدارة الإقامة.'],
  ['nettoyage-evenementiel', 'تنظيف أماكن المناسبات', 'تجهيز القاعات وتنظيفها قبل المناسبة أو بعدها حسب موعد تسليم المكان.']
];

const faqs = [
  { q: 'كيف أعرف ثمن شركة تنظيف في الدار البيضاء؟', a: 'يتحدد السعر حسب المساحة وحالة المكان ونوع الخدمة وعدد الزيارات وسهولة الوصول. أرسل صوراً وحدد الأعمال المطلوبة حتى يكون عرض السعر واضحاً وقابلاً للمقارنة.' },
  { q: 'كيف أختار شركة نظافة قريبة مني؟', a: 'اسأل أولاً عن إمكانية التدخل في حيك، ثم تحقق مما يشمله العرض من مهام ومعدات وعدد زيارات. بالنسبة للتنظيف المنتظم، اتفق على الجدول وطريقة متابعة الخدمة.' },
  { q: 'هل يمكن طلب تنظيف مستعجل في كازا؟', a: 'اتصل بنا واذكر عنوان المكان وطبيعة التنظيف والوقت المطلوب. نؤكد لك أقرب موعد متاح حسب الحي ونوع التدخل.' },
  { q: 'هل يمكن طلب خدمات التنظيف خارج الدار البيضاء؟', a: 'أرسل اسم المدينة أو الجماعة والعنوان ونوع الخدمة. نتحقق من إمكانية التدخل في منطقتك قبل تحديد الموعد وإعداد العرض.' }
];

export default function ArabicHomePage() {
  const { content } = useSiteData();
  const phone = content.phone || '+212 725 57 25 50';
  const telephone = phone.replace(/[^\d+]/g, '');
  const whatsapp = phone.replace(/\D/g, '');
  const message = encodeURIComponent('السلام عليكم، أريد عرض سعر لخدمة التنظيف. المدينة والحي: ');

  return (
    <main lang={language} dir="rtl">
      <Seo
        title={title}
        description={description}
        path={path}
        language={language}
        alternates={homeLocales}
        image="/hero.webp"
        structuredData={[
          buildWebPageSchema({ name: title, path, description, language }),
          buildFaqSchema(faqs)
        ]}
      />
      <section className="inner-hero">
        <div className="container">
          <Link to={homeLocales['fr-MA']} lang="fr-MA" hrefLang="fr-MA" className="btn btn-sm btn-outline-light mb-3">Français</Link>
          <h1>{title}</h1>
          <p>إيماس شركة تنظيف وصيانة في الدار البيضاء (كازا). نقدم خدمات النظافة للمنازل والشركات والمحلات ومواقع الأشغال، بزيارة واحدة أو بعقد صيانة منتظم.</p>
          <div className="d-flex flex-wrap gap-2">
            <a className="btn btn-light" href={`https://wa.me/${whatsapp}?text=${message}`}>اطلب عرض سعر عبر واتساب</a>
            <a className="btn btn-outline-light" href={`tel:${telephone}`}>اتصل بنا <bdi>{phone}</bdi></a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="arabic-home-services">
        <div className="container">
          <h2 className="section-title" id="arabic-home-services">خدمات التنظيف للأفراد والشركات</h2>
          <div className="row g-3 mt-2">
            {services.map(([slug, label, summary]) => {
              const arabicPath = serviceLocales[slug]?.[language];
              return (
                <div className="col-md-6 col-lg-4" key={slug}>
                  <div className="h-100 border rounded-4 p-3">
                    <h3 className="h5">
                      <Link to={arabicPath ?? `/services/${slug}`} hrefLang={arabicPath ? language : 'fr-MA'}>{label}</Link>
                    </h3>
                    <p className="mb-0">{summary}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section light-area" aria-labelledby="arabic-home-areas">
        <div className="container">
          <h2 className="section-title" id="arabic-home-areas">مناطق خدمة النظافة بالدار البيضاء وضواحيها</h2>
          <p>اذكر الحي أو المدينة عند طلب عرض السعر حتى نؤكد توفر الخدمة ونحدد موعد التدخل.</p>
          <dl className="row g-3 mb-0">
            <div className="col-md-6">
              <dt>أحياء الدار البيضاء</dt>
              <dd>المعاريف، أنفا، بوركون، كاليفورنيا، سيدي معروف، عين الذئاب، راسين، غوتيي، وسط المدينة، عين السبع، عين الشق، الحي الحسني، الألفة، بلفيدير، بالمْيِي، فال فلوري، الواحة، القطب المالي للدار البيضاء، كازا أنفا، المارينا، تكنوبارك، الصخور السوداء، سيدي عثمان وسيدي البرنوصي.</dd>
            </div>
            <div className="col-md-6">
              <dt>المدن والجماعات القريبة</dt>
              <dd>بوسكورة، دار بوعزة، المحمدية، بنسليمان، المنصورية، النواصر، زناتة، برشيد، سطات، حد السوالم وتيط مليل.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="arabic-home-faq">
        <div className="container">
          <h2 className="section-title" id="arabic-home-faq">عرض السعر ومواعيد التنظيف</h2>
          {faqs.map(({ q, a }) => (
            <details className="border rounded-3 p-3 mb-2" key={q}>
              <summary className="fw-semibold">{q}</summary>
              <p className="mb-0 mt-2">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
