import { useState, useEffect } from 'react';
import axios from 'axios';
import { useSiteData } from '../context/SiteDataContext';
import { serviceOptions } from '../data/serviceOptions';
import { trackConversion } from '../utils/contactLinks';

const arabicServiceOptions = [
  ['Femme de Ménage à Domicile', 'عاملة نظافة منزلية'],
  ['Grand Ménage', 'تنظيف عميق للمنازل'],
  ['Nettoyage de Vitres', 'تنظيف الزجاج والواجهات'],
  ['Canapés, Tapis et Moquettes', 'تنظيف الكنب والزرابي والموكيت'],
  ['Nettoyage Fin de Chantier', 'التنظيف بعد البناء والأشغال'],
  ['Traitement et Cristallisation des Sols', 'جلي الرخام ومعالجة الأرضيات'],
  ['Nettoyage de Bureaux et Locaux', 'تنظيف المكاتب والشركات'],
  ['Nettoyage de Panneaux Solaires', 'تنظيف الألواح الشمسية'],
  ['Nettoyage de Commerces', 'تنظيف المحلات التجارية'],
  ['Nettoyage Industriel', 'التنظيف الصناعي'],
  ['Nettoyage Parties Communes / Syndic', 'تنظيف الأجزاء المشتركة والعمارات'],
  ['Nettoyage Événementiel', 'تنظيف أماكن المناسبات'],
  ['Autre Prestation / Devis Sur Mesure', 'خدمة أخرى / عرض مخصص']
];

function QuoteModal({ isOpen, onClose, initialData, language = 'fr' }) {
  const { apiBaseUrl } = useSiteData();
  const arabic = language === 'ar';

  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Grand Ménage',
    title: 'Demande de Devis - Nettoyage',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (isOpen) {
      const selectedService = initialData?.service || 'Grand Ménage';
      const defaultTitle = initialData?.service
        ? `${arabic ? 'طلب عرض سعر' : 'Demande de Devis'} - ${initialData.service}`
        : (initialData?.title || (arabic ? 'طلب عرض سعر مجاني للتنظيف' : 'Demande de Devis - Nettoyage'));

      setFormState({
        name: '',
        phone: '',
        email: '',
        service: selectedService,
        title: defaultTitle,
        message: initialData?.area ? `${arabic ? 'الحي أو المدينة' : 'Quartier ou commune'} : ${initialData.area}\n` : ''
      });
      setIsSuccess(false);
      setStatusMessage('');
      setLoading(false);
    }
  }, [isOpen, initialData, arabic]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'service') {
      setFormState((prev) => ({
        ...prev,
        service: value,
        title: `${arabic ? 'طلب عرض سعر' : 'Demande de Devis'} - ${value}`
      }));
    } else {
      setFormState((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage('');

    try {
      await axios.post('https://formsubmit.co/ajax/contact@emas.ma', {
        name: formState.name,
        phone: formState.phone,
        email: formState.email,
        service: formState.service,
        title: formState.title,
        message: formState.message || 'Aucun message spécifié',
        _subject: `[DEVIS EMAS] ${formState.title} - ${formState.name} (${formState.phone})`,
        _replyto: formState.email,
        _template: 'table'
      }).catch((err) => {
        console.log('FormSubmit notice:', err.message);
      });

      await axios.post(`${apiBaseUrl}/api/contact`, {
        name: formState.name,
        phone: formState.phone,
        email: formState.email,
        service: formState.service,
        title: formState.title,
        message: formState.message
      }).catch(() => null);

      setIsSuccess(true);

      if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        window.gtag('event', 'conversion', {
          send_to: 'AW-18363723978/A8GVCMXEtOQcEMrhwLRE'
        });
      }
    } catch (err) {
      console.error(err);
      setStatusMessage(
        arabic
          ? 'حدث خطأ أثناء الإرسال. يرجى الاتصال بنا مباشرة على 07 25 57 25 50.'
          : 'Une erreur est survenue. Veuillez nous appeler directement au 07 25 57 25 50.'
      );
    } finally {
      setLoading(false);
    }
  };

  const whatsappMessage = encodeURIComponent(
    arabic
      ? `السلام عليكم إيماس للتنظيف، قمت بإرسال طلب عرض سعر:\nالاسم: ${formState.name}\nالهاتف: ${formState.phone}\nالخدمة: ${formState.service}\nالموضوع: ${formState.title}`
      : `Bonjour EMAS Nettoyage, j'ai rempli une demande de devis :\nNom: ${formState.name}\nTél: ${formState.phone}\nService: ${formState.service}\nObjet: ${formState.title}`
  );

  return (
    <div className="quote-modal-overlay" onClick={onClose} lang={arabic ? 'ar-MA' : 'fr'} dir={arabic ? 'rtl' : 'ltr'}>
      <div className="quote-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="quote-modal-header">
          <div className="d-flex align-items-center gap-2">
            <span className="quote-modal-icon">
              <i className="bi bi-file-earmark-text-fill" />
            </span>
            <div>
              <h4 className="mb-0 fw-bold" style={{ color: '#04508d' }}>
                {arabic ? 'طلب عرض سعر مجاني' : 'Demander un Devis Gratuit'}
              </h4>
              <p className="text-muted small mb-0">
                {arabic ? 'تقدير سريع ومجاني وبدون أي التزام، مكيّف حسب حاجاتكم' : 'Estimation rapide, sans engagement et adaptée à vos besoins'}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="quote-modal-close"
            onClick={onClose}
            aria-label={arabic ? 'إغلاق' : 'Fermer'}
          >
            <i className="bi bi-x-lg" />
          </button>
        </div>

        <div className="quote-modal-body">
          {isSuccess ? (
            <div className="quote-success-box text-center py-4">
              <div className="quote-success-icon mx-auto mb-3">
                <i className="bi bi-check-circle-fill text-success" />
              </div>
              <h4 className="fw-bold text-success mb-2">
                {arabic ? 'تم إرسال طلبكم بنجاح!' : 'Demande Envoyée avec Succès !'}
              </h4>
              <p className="text-muted mb-4" style={{ lineHeight: 1.6 }}>
                {arabic ? (
                  <>
                    شكراً <strong>{formState.name}</strong>! تم استلام طلبكم من طرف فريقنا وسنتواصل معكم في أقرب وقت على الرقم <strong dir="ltr">{formState.phone}</strong>.
                  </>
                ) : (
                  <>
                    Merci <strong>{formState.name}</strong> ! Votre demande de devis a bien été transmise à notre équipe.
                    Nous vous contacterons dans les plus brefs délais au <strong>{formState.phone}</strong>.
                  </>
                )}
              </p>

              <div className="d-flex flex-column flex-sm-row justify-content-center gap-2">
                <a
                  href={`https://wa.me/212725572550?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-success fw-bold px-4 py-2 rounded-pill shadow-sm"
                  onClick={() => trackConversion('whatsapp_quote_modal_success')}
                >
                  <i className="bi bi-whatsapp me-2" />
                  {arabic ? 'تأكيد عبر واتساب' : 'Confirmer sur WhatsApp'}
                </a>
                <button
                  type="button"
                  className="btn btn-outline-secondary px-4 py-2 rounded-pill fw-bold"
                  onClick={onClose}
                >
                  {arabic ? 'إغلاق' : 'Fermer'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="quote-form">
              {statusMessage && (
                <div className="alert alert-danger py-2 small mb-3">
                  <i className="bi bi-exclamation-triangle-fill me-1" />
                  {statusMessage}
                </div>
              )}

              <div className="row g-3">
                <div className="col-12">
                  <label className="form-label fw-bold small text-secondary mb-1">
                    <i className="bi bi-bookmark-fill me-1 text-primary" />
                    {arabic ? 'عنوان الطلب' : 'Titre de la Demande'}
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formState.title}
                    onChange={handleChange}
                    required
                    className="form-control"
                    placeholder={arabic ? 'مثال: طلب عرض سعر - تنظيف عميق' : 'Ex: Demande de Devis - Grand Ménage'}
                  />
                </div>

                <div className="col-md-12">
                  <label className="form-label fw-bold small text-secondary mb-1">
                    <i className="bi bi-stars me-1 text-primary" />
                    {arabic ? 'الخدمة المطلوبة' : 'Service / Prestation Souhaitée'}
                  </label>
                  <select
                    name="service"
                    value={formState.service}
                    onChange={handleChange}
                    required
                    className="form-select fw-semibold"
                    style={{ color: '#04508d' }}
                  >
                    {arabic
                      ? arabicServiceOptions.map(([val, label]) => <option key={val} value={val}>{label}</option>)
                      : serviceOptions.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-bold small text-secondary mb-1">
                    <i className="bi bi-person-fill me-1 text-primary" />
                    {arabic ? 'الاسم الكامل *' : 'Nom Complet *'}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    className="form-control"
                    placeholder={arabic ? 'مثال: محمد العلمي' : 'Ex: Mohamed Alami'}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-bold small text-secondary mb-1">
                    <i className="bi bi-telephone-fill me-1 text-primary" />
                    {arabic ? 'رقم الهاتف *' : 'Numéro de Téléphone *'}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formState.phone}
                    onChange={handleChange}
                    required
                    className="form-control"
                    placeholder="07 25 57 25 50"
                    dir="ltr"
                  />
                </div>

                <div className="col-12">
                  <label className="form-label fw-bold small text-secondary mb-1">
                    <i className="bi bi-envelope-fill me-1 text-primary" />
                    {arabic ? 'البريد الإلكتروني *' : 'Adresse Email *'}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    className="form-control"
                    placeholder="contact@exemple.com"
                    dir="ltr"
                  />
                </div>

                <div className="col-12">
                  <label className="form-label fw-bold small text-secondary mb-1">
                    <i className="bi bi-chat-text-fill me-1 text-primary" />
                    {arabic ? 'تفاصيل الطلب *' : 'Sujet & Détails de Votre Demande *'}
                  </label>
                  <textarea
                    name="message"
                    rows="3"
                    value={formState.message}
                    onChange={handleChange}
                    required
                    className="form-control"
                    placeholder={arabic
                      ? 'اذكر المساحة التقريبية (م²)، الحي أو المدينة، والموعد المفضل...'
                      : 'Précisez la superficie (m²), ville/adresse, date souhaitée ou toute consigne particulière...'}
                  />
                </div>
              </div>

              <div className="mt-4 d-flex flex-column gap-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-emergency btn-lg py-3 fw-bold rounded-pill shadow-sm w-100"
                >
                  {loading ? (
                    <span>
                      <span className="spinner-border spinner-border-sm me-2" role="status" />
                      {arabic ? 'جاري الإرسال...' : 'Envoi en cours...'}
                    </span>
                  ) : (
                    <span>
                      <i className="bi bi-send-fill me-2" />
                      {arabic ? 'إرسال طلب عرض السعر' : 'Envoyer Ma Demande de Devis'}
                    </span>
                  )}
                </button>

                <div className="text-center pt-2">
                  <span className="small text-muted">
                    {arabic ? 'طلب مستعجل؟ اتصل بنا مباشرة على ' : 'Besoin urgent ? Appelez-nous directement au '}
                    <a href="tel:0725572550" className="fw-bold text-primary text-decoration-none" onClick={() => trackConversion('call_quote_modal')}>
                      <bdi dir="ltr">07 25 57 25 50</bdi>
                    </a>
                  </span>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default QuoteModal;
