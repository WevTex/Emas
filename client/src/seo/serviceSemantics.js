import { localAreaPhrase } from '../data/localServiceAreas.js';
import { serviceSemantics } from '../data/serviceSemantics.js';

const titleLocations = {
  cfc: 'à CFC Casablanca',
  'centre-ville': 'à Casablanca Centre',
  'marina-casablanca': 'à la Marina Casablanca',
  'technopark-casablanca': 'au Technopark de Casablanca',
  oasis: 'à l’Oasis',
  oulfa: 'à Oulfa'
};

const contexts = {
  residential_villas: 'Dans une villa ou une résidence, indiquez les niveaux à traiter, les pièces occupées et les accès depuis la rue ou le jardin.',
  urban_apartments_offices: 'Pour un appartement, un showroom ou un bureau, indiquez l’étage, le créneau de livraison et les espaces qui doivent rester accessibles.',
  industrial_commercial: 'Sur un site professionnel, séparez les zones de circulation, de production et d’accueil. Donnez les créneaux d’accès au responsable du site.',
  mixed: 'Si le logement et le local professionnel sont à des adresses différentes, préparez un inventaire et un créneau pour chacun.'
};

const fits = (text, min, max) => text.length >= min && text.length <= max;

export function frenchLocalTitle(term, area) {
  const place = titleLocations[area.slug] || localAreaPhrase(area);
  const candidates = [
    [term.name, term.variation],
    [term.name, term.shortVariation],
    [term.compact, term.variation],
    [term.compact, term.shortVariation],
    [term.name],
    [term.compact]
  ];
  const titles = candidates.flatMap(parts => ['EMAS Nettoyage', 'EMAS'].map(brand => {
    const subject = [...new Set(parts)].join(' et ');
    return `${subject} ${place} | ${brand}`;
  }));
  return titles.find(title => fits(title, 55, 65)) || titles.find(title => title.length <= 65);
}

const arabicTitle = term => [
  `${term.name} بالدار البيضاء، ${term.variation} | إيماس`,
  `${term.name} بالدار البيضاء | إيماس لخدمات التنظيف`
].find(title => fits(title, 55, 65)) || `${term.name} بالدار البيضاء | إيماس لخدمات التنظيف`;

export function semanticMetadata(term, area, arabic = false) {
  const starts = arabic
    ? [`${term.summary} بالدار البيضاء`, `${term.name} بالدار البيضاء، ${term.variation}`]
    : [`${term.summary} ${localAreaPhrase(area)}`, `${term.name} ${localAreaPhrase(area)} : ${term.variation.toLowerCase()}`];
  const details = arabic
    ? ['معدات مهنية تختار حسب السطح وظروف الوصول', 'تجهيزات مهنية تناسب نوع السطح وحالة المكان', 'اختيار المعدات المهنية بعد مراجعة الموقع والمساحة']
    : ['Matériel professionnel adapté au site', 'Matériel pro adapté aux surfaces et aux accès', 'Équipement professionnel choisi selon la surface et les accès', 'Préparation des accès et choix du matériel professionnel avant passage'];
  const actions = arabic
    ? ['اطلب عرض سعر مجاني حسب المساحة.', 'أرسل المساحة والصور للحصول على عرض سعر مجاني.', 'تواصل معنا للحصول على عرض سعر مجاني بعد مراجعة الطلب.']
    : ['Devis gratuit 7j/7.', 'Envoyez vos photos. Devis gratuit 7j/7.', 'Indiquez la surface. Demandez un devis gratuit 7j/7.'];
  const choices = starts.flatMap(start => [term.metaEquipment, ...details].flatMap(detail => actions.map(action => `${start}. ${detail}. ${action}`)));
  return {
    title: arabic ? arabicTitle(term) : frenchLocalTitle(term, area),
    description: choices.find(text => fits(text, 145, 160)) || choices.find(text => text.length <= 160) || choices[0]
  };
}

export function frenchServiceContent(slug, area, details) {
  const term = serviceSemantics[slug]?.fr;
  if (!term) return null;
  const place = localAreaPhrase(area);
  const context = contexts[details.profileKey] || contexts.mixed;
  return {
    term,
    context,
    metadata: semanticMetadata(term, area),
    faqs: [
      { q: `Quel tarif prévoir pour la prestation « ${term.name.toLowerCase()} » ${place} ?`, a: `Devis gratuit sur demande. L’estimation tient compte de ${term.scope}.` },
      { q: `Que faut-il joindre à la demande de devis ${place} ?`, a: `Envoyez l’adresse, le créneau souhaité et des photos. Précisez ${term.scope}. ${area.access}` },
      { q: `Quel matériel utilisez-vous ${place} pour cette prestation ?`, a: term.equipment },
      { q: `Dans quel délai l’équipe peut-elle intervenir ${place} ?`, a: 'Indiquez la date et l’heure à laquelle les lieux seront disponibles. EMAS confirme le premier créneau compatible avec les accès, les équipements et la durée estimée.' },
      { q: `Comment vérifier le résultat du nettoyage ${place} ?`, a: term.check }
    ]
  };
}

export function arabicServiceFaqs(term) {
  return [
    { q: 'ما تكلفة الخدمة بالدار البيضاء؟', a: `عرض سعر مجاني حسب المساحة. يحدد التقدير حسب ${term.scope}.` },
    { q: 'ما المعلومات المطلوبة لعرض السعر؟', a: `أرسل الحي والعنوان والصور والتاريخ المطلوب، ووضح ${term.scope}.` },
    { q: 'ما المعدات المستخدمة لهذه الخدمة؟', a: term.equipment },
    { q: 'متى يمكن ترتيب التدخل؟', a: 'نؤكد أقرب موعد متاح بعد مراجعة العنوان ووقت الولوج والمعدات اللازمة ومدة التدخل.' },
    { q: 'كيف يتم التحقق من النتيجة؟', a: term.check }
  ];
}
