export const QUOTE_PHONE = '+212725572550';
export const GOOGLE_ADS_CONVERSION_ID = 'AW-18363723978/A8GVCMXEtOQcEMrhwLRE';

export function trackConversion(channel = 'lead') {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'conversion', {
      send_to: GOOGLE_ADS_CONVERSION_ID,
      event_category: 'lead',
      event_label: channel
    });
  }
}

export function quoteMessage(areaPhrase = 'à Casablanca', service) {
  const request = service ? `la prestation « ${service} »` : 'un nettoyage';
  return `Bonjour Emas Nettoyage, je souhaite un devis gratuit pour ${request} ${areaPhrase}.`;
}

export function contactLinks(phone = '') {
  const digits = phone.replace(/[^\d+]/g, '');
  const whatsapp = digits.replace(/^\+|^00/, '').replace(/^0(?=\d{9}$)/, '212');

  return {
    telephone: `tel:${digits}`,
    whatsapp: (message) => `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`
  };
}
