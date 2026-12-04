export function contactLinks(phone = '') {
  const digits = phone.replace(/[^\d+]/g, '');
  const whatsapp = digits.replace(/^\+|^00/, '').replace(/^0(?=\d{9}$)/, '212');

  return {
    telephone: `tel:${digits}`,
    whatsapp: (message) => `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`
  };
}
