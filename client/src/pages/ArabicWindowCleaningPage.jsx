import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { useSiteData } from '../context/SiteDataContext';
import { getServiceBySlug } from '../data/servicesData';
import { windowCleaningPaths } from '../data/windowCleaningLocales';
import { buildFaqSchema, buildServiceSchema, buildWebPageSchema } from '../seo/schemas';
import { optimizedPhoto } from '../utils/resolveMediaPath';

const language = 'ar-MA';
const path = windowCleaningPaths[language];
const title = 'تنظيف الزجاج والنوافذ بالدار البيضاء';
const description = 'شركة تنظيف الزجاج بالدار البيضاء. غسيل نوافذ المنازل والفيلات وواجهات المحلات والمباني الزجاجية، مع عرض سعر حسب المساحة والارتفاع وإمكانية الوصول.';
const [image] = getServiceBySlug('nettoyage-de-vitres').images;
const displayImage = `${import.meta.env.BASE_URL}${optimizedPhoto(image).slice(1)}`;
const faqs = [
  {
    q: 'ما ثمن تنظيف الزجاج بالدار البيضاء؟',
    a: 'يتحدد السعر حسب عدد النوافذ أو مساحة الواجهة، وارتفاع الزجاج، وإمكانية الوصول إلى الجهتين. أرسل صوراً واذكر إن كنت تريد تنظيف الإطارات والمجاري ضمن العرض.'
  },
  {
    q: 'كيف يتم تنظيف الزجاج المرتفع؟',
    a: 'نراجع صور الواجهة والمساحة المتاحة أسفلها لتحديد إمكانية استخدام عصا تلسكوبية بالماء النقي أو منصة رفع. نؤكد طريقة العمل بعد التحقق من شروط الوصول.'
  },
  {
    q: 'هل يمكن طلب غسيل الزجاج بانتظام للمحلات والشركات؟',
    a: 'نعم، يمكن الاتفاق على جدول لتنظيف واجهات المحلات ونوافذ المكاتب حسب ساعات العمل وعدد الزيارات المطلوبة.'
  },
  {
    q: 'كيف أتأكد من توفر الخدمة في منطقتي؟',
    a: 'اذكر الحي في الدار البيضاء، مثل عين الذئاب أو المعاريف أو سيدي معروف أو كاليفورنيا أو أنفا. إذا كان العنوان في بوسكورة أو المحمدية، أرسل اسم المنطقة والعنوان لتأكيد إمكانية التدخل.'
  }
];

export default function ArabicWindowCleaningPage() {
  const { content } = useSiteData();
  const phone = (content.phone || '+212 725 57 25 50').replace(/\D/g, '');
  const message = encodeURIComponent('السلام عليكم، أريد عرض سعر لتنظيف الزجاج. الحي أو المدينة: ');
  const quoteUrl = `https://wa.me/${phone}?text=${message}`;

  return (
    <main lang={language} dir="rtl">
      <Seo
        title={title}
        description={description}
        path={path}
        language={language}
        alternates={windowCleaningPaths}
        image={image}
        structuredData={[
          buildWebPageSchema({ name: title, path, description, language }),
          buildServiceSchema({ name: title, path, description, image }),
          buildFaqSchema(faqs)
        ]}
      />
      <section className="inner-hero">
        <div className="container">
          <Link className="btn btn-sm btn-outline-light mb-3" to={windowCleaningPaths['fr-MA']} lang="fr-MA" hrefLang="fr-MA">
            Français
          </Link>
          <h1>{title}</h1>
          <p>تقدم إيماس خدمة غسيل ومسح الزجاج في الدار البيضاء (كازا)، من نوافذ الشقق والفيلات إلى واجهات المتاجر والشركات.</p>
          <a className="btn btn-light" href={quoteUrl}>اطلب عرض سعر عبر واتساب</a>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="row g-4 align-items-start">
            <div className="col-lg-8">
              <h2 className="h4">غسيل واجهات المحلات التجارية والشركات</h2>
              <p>نغسل الواجهات الزجاجية للمحلات والمقاهي والمطاعم والصيدليات وصالات العرض. عند طلب تنظيف واجهة شركة، حدد الأبواب الزجاجية ومناطق الاستقبال المطلوب غسلها وساعات العمل التي تناسبك.</p>
              <h2 className="h4 mt-4">تنظيف واجهات المباني الزجاجية والزجاج المرتفع</h2>
              <p>يتطلب تنظيف واجهات العمارات والمباني المكتبية معرفة الارتفاع وطريقة الوصول إلى الزجاج. أرسل صورة للواجهة ومحيطها لتقييم المعدات المناسبة قبل تحديد موعد التدخل.</p>
              <h2 className="h4 mt-4">تنظيف نوافذ الفيلات والشقق</h2>
              <p>يمكن طلب غسيل النوافذ والأبواب الزجاجية الواسعة من الداخل والخارج بحسب إمكانية الوصول. اذكر النوافذ المرتفعة أو الأجزاء الزجاجية في الشرفة عند طلب العرض.</p>
              <h2 className="h4 mt-4">تنظيف الزجاج بعد البناء والأشغال</h2>
              <p>إذا بقيت آثار الطلاء أو الغبار أو اللاصق على النوافذ بعد الأشغال، أرسل صوراً للبقع واذكر إن كان على الزجاج غشاء حماية أو طبقة خاصة لتحديد طريقة التنظيف المناسبة.</p>
            </div>
            <div className="col-lg-4">
              <img className="img-fluid rounded mb-3" src={displayImage} alt="غسيل الواجهات والنوافذ الزجاجية" loading="lazy" />
              <section className="service-quote-box rounded-4 border p-4">
                <h2 className="h4">عرض سعر لتنظيف الزجاج في كازا</h2>
                <p>أرسل الحي أو المدينة، وصور الزجاج، وعدد النوافذ أو مساحة الواجهة. نؤكد إمكانية التدخل والسعر حسب العنوان وظروف الوصول.</p>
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
          <h2 className="section-title">أسئلة شائعة عن تنظيف الزجاج</h2>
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
