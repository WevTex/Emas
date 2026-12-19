import { formatStartingPrice } from './quoteEstimates';

// Set a minimum to a confirmed positive MAD amount to show an indicative starting rate.
export const carWashPricing = {
  quote: { fr: 'Sur devis gratuit', ar: 'عرض سعر مجاني' },
  services: [
    { id: 'exterior', minimum: null, fr: 'Lavage extérieur à domicile (citadine, berline, SUV)', ar: 'غسيل خارجي في الموقع للسيارات الصغيرة والسيدان والدفع الرباعي' },
    { id: 'complete', minimum: null, fr: 'Lavage complet intérieur et extérieur', ar: 'غسيل داخلي وخارجي كامل' },
    { id: 'upholstery', minimum: null, fr: 'Shampouinage des sièges et tapis par injection-extraction', ar: 'غسل المقاعد والموكيت بتقنية الحقن والاستخراج' },
    { id: 'steam', minimum: null, fr: 'Vapeur, désinfection et soin des plastiques ou du cuir sur demande', ar: 'التنظيف بالبخار والتعقيم والعناية بالبلاستيك أو الجلد حسب الطلب' },
    { id: 'fleet', minimum: null, fr: 'Préparation avant vente ou nettoyage de flotte sur demande', ar: 'تنظيف قبل البيع أو غسيل أسطول الشركات حسب الطلب' }
  ]
};

export function carWashPrice(service, language) {
  return Number.isFinite(service.minimum) && service.minimum > 0
    ? formatStartingPrice(service.minimum, false, language)
    : carWashPricing.quote[language];
}
