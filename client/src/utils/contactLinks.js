export const QUOTE_PHONE = '+212725572550';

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
