export const indicativeQuoteNote = 'Tarif indicatif – Devis gratuit et personnalisé après estimation ou visite';
export const indicativeQuoteNoteAr = 'تقدير استرشادي أولي – عرض سعر مجاني ومفصل بعد التقييم أو إرسال الصور';

// Working estimates for a straightforward intervention. Access, frequency and exact
// scope are reviewed separately before EMAS issues a quote.
export const quoteRates = {
  'nettoyage-de-vitres': { minimum: 200, rate: 10, unit: 'vitrage' },
  'canapes-tapis-moquettes': { minimum: 250, rate: 85, unit: 'places', label: 'Nettoyage de canapé' },
  matelas: { minimum: 250, rate: 250, unit: 'matelas', label: 'Nettoyage de matelas' },
  'tapis-moquettes': { minimum: 150, rate: 30, unit: 'surface', label: 'Nettoyage de tapis ou de moquette' },
  'grand-menage': { minimum: 350, rate: 15, unit: 'surface' },
  'nettoyage-fin-de-chantier': { minimum: 600, rate: 15, unit: 'surface' },
  'traitement-cristallisation-des-sols': { minimum: 500, rate: 45, unit: 'surface' },
  'nettoyage-de-bureaux': { minimum: 300, rate: 6, unit: 'surface' },
  'nettoyage-panneaux-solaires': { minimum: 250, rate: 25, unit: 'panneaux' },
  'femme-de-menage': { minimum: 150, rate: 2.5, unit: 'surface' },
  'nettoyage-de-commerces': { minimum: 350, rate: 8, unit: 'surface' },
  'nettoyage-industriel': { minimum: 600, rate: 7, unit: 'surface' },
  'nettoyage-parties-communes': { minimum: 300, rate: 8, unit: 'surface' },
  'nettoyage-evenementiel': { minimum: 500, rate: 10, unit: 'surface' },
  'nettoyage-vitres-en-hauteur-nacelle': { minimum: 1500, rate: 30, unit: 'vitrage' },
  'nettoyage-fin-de-bail-etat-des-lieux': { minimum: 500, rate: 15, unit: 'surface' },
  'nettoyage-apres-sinistre-incendie-inondation': { minimum: 900, rate: 25, unit: 'surface', limit: 'Nettoyage localisé sur un site sécurisé. L’assèchement, la décontamination et la restauration spécialisée se chiffrent séparément.' },
  'nettoyage-et-desinfection-cabinets-medicaux-cliniques': { minimum: 350, rate: 8, unit: 'surface', limit: 'Repère pour l’entretien des surfaces d’un cabinet, sous réserve du protocole et des accès validés avec le référent.' },
  'nettoyage-parking-et-parties-communes-syndic': { minimum: 500, rate: 8, unit: 'surface' },
  'nettoyage-hotels-restaurants-cafes-chr': { minimum: 450, rate: 12, unit: 'surface' },
  'poncage-cristallisation-marbre-zellige': { minimum: 600, rate: 55, unit: 'surface' },
  'nettoyage-panneaux-solaires-parcs-industriels': { minimum: 900, rate: 18, unit: 'surface' },
  'nettoyage-urgence-diogene-insalubre': { minimum: 1200, rate: 30, unit: 'surface', limit: 'Estimation initiale de remise en état sur site sécurisé. Volume d’encombrants à évacuer et désinfection approfondie confirmés après visite.' }
};

const amountFormat = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 });

export function formatStartingPrice(amount, perSquareMetre = false, language = 'fr') {
  const formatted = amountFormat.format(amount);
  if (language === 'ar') {
    return `ابتداءً من ${formatted} درهم${perSquareMetre ? ' / م²' : ''}`;
  }
  return `À partir de ${formatted} DH${perSquareMetre ? ' / m²' : ''}`;
}
