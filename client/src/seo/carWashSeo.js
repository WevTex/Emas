import { localAreaPhrase } from '../data/localServiceAreas.js';

const shortPlaces = {
  'centre-ville': 'au centre-ville de Casablanca',
  cfc: 'à CFC Casablanca',
  'marina-casablanca': 'à la Marina Casablanca',
  'technopark-casablanca': 'au Technopark Casablanca',
  oasis: 'à l’Oasis',
  oulfa: 'à Oulfa'
};
const inRange = (text, min, max) => text.length >= min && text.length <= max;

export function carWashMetadata(area, profile, { arabic, hub }) {
  if (arabic) return {
    title: 'غسيل السيارات في المنزل بالدار البيضاء | إيماس لخدمات التنظيف',
    description: 'غسيل السيارات في المنزل بالدار البيضاء. تنظيف المقاعد بتقنية الحقن والاستخراج أو بالبخار حسب القماش، في مرآب أو موقف مرخص. اطلب عرض سعر مجاني عبر واتساب.'
  };

  const place = shortPlaces[area.slug] ?? localAreaPhrase(area);
  const modifiers = hub ? ['Pressing auto', 'Intérieur et extérieur'] : [profile.modifier, profile.shortModifier, 'Sur rendez-vous'];
  const titles = ['Lavage voiture à domicile', 'Lavage auto à domicile', 'Lavage voiture', 'Lavage auto']
    .flatMap(name => modifiers.flatMap(modifier => ['EMAS Nettoyage', 'EMAS'].map(brand => `${name} ${place} – ${modifier} | ${brand}`)));
  const starts = hub
    ? [`Lavage auto à domicile ${place}. Place privée autorisée`]
    : [`Lavage voiture à domicile ${place}. ${profile.parking}`, `Lavage auto ${place}. ${profile.parking}`];
  const methods = [
    'Vapeur et injection-extraction selon le textile.',
    'Nettoyage vapeur ou injection-extraction selon la matière.',
    'Vapeur ou injection-extraction selon les sièges et les accès.',
    'Vapeur ou injection-extraction selon le textile et les conditions d’accès.'
  ];
  const descriptions = starts.flatMap(start => methods.flatMap(method => [
    `${start}. ${method} Devis gratuit 7j/7.`,
    `${start}. ${method} Envoyez vos photos. Devis gratuit 7j/7.`
  ]));
  return {
    title: titles.find(value => inRange(value, 55, 65)),
    description: descriptions.find(value => inRange(value, 145, 160))
  };
}

export function carWashFaqs(area, profile, arabic, quoteLabel, localNote) {
  const place = localAreaPhrase(area);
  if (arabic) return [
    { q: 'ما ثمن غسيل سيارة صغيرة أو دفع رباعي أو سيارة نفعية؟', a: `${quoteLabel}. أرسل نوع السيارة وصورها والمساحة المطلوب تنظيفها وحالة المقاعد للحصول على تقدير مناسب.` },
    { q: 'هل يمكن الغسيل في المرآب أو موقف تحت الأرض أو في مقر العمل؟', a: 'نؤكد ملاءمة المكان بعد التحقق من الإذن والتهوية والمساحة حول السيارة وإمكانية جمع مياه الغسيل. إذا تعذر التدخل نبحث معكم عن مكان خاص مناسب.' },
    { q: 'هل توفرون الماء والكهرباء أم يجب توفيرهما؟', a: 'أخبرونا قبل الحجز إن كان هناك مصدر ماء أو مقبس كهربائي مسموح باستعماله. نؤكد الموارد المطلوبة حسب طريقة التنظيف والموقع.' },
    { q: 'كم يستغرق التنظيف وجفاف المقاعد؟', a: 'تختلف مدة التدخل والجفاف حسب السيارة والقماش وحالة البقع والتهوية. نحدد الموعد حسب وقت استعمال السيارة ونوضح متى يمكن الجلوس على المقاعد.' },
    { q: 'كيف تعالجون البقع وشعر الحيوانات والروائح والجلد؟', a: 'نفحص النسيج ونبدأ بالشفط ثم نختار إزالة البقع أو الحقن والاستخراج إذا كان القماش مناسباً. العناية بالجلد ومعالجة الروائح والتعقيم تكون حسب الحالة والطلب.' },
    { q: 'هل تغسلون أسطول السيارات وما أجل الحجز؟', a: 'نراجع الطلب حسب عدد السيارات ومكان الوقوف ومواعيد استعمالها. أرسلوا قائمة المركبات والمواعيد المطلوبة لنؤكد أول فترة متاحة.' }
  ];
  return [
    { q: `Quel tarif pour une citadine, un SUV ou un utilitaire ${place} ?`, a: `${quoteLabel}. Indiquez le type de véhicule, les faces extérieures à laver et l’état des sièges ou du coffre. Des photos aident à confirmer le périmètre.` },
    { q: `Intervenez-vous en sous-sol, en garage ou au travail ${place} ?`, a: `${localNote} ${profile.access} Le passage est confirmé après vérification de l’autorisation, de la ventilation et de la gestion de l’eau.` },
    { q: 'Faut-il prévoir de l’eau ou une prise électrique ?', a: 'Signalez les points d’eau et prises accessibles avec l’autorisation du site. L’équipe précise ce qui est nécessaire pour la méthode retenue avant la réservation.' },
    { q: 'Combien de temps prennent le lavage et le séchage des sièges ?', a: 'La durée dépend du véhicule, de l’état des textiles, de l’humidité et de la ventilation. Indiquez l’heure de reprise du véhicule pour que l’équipe précise le créneau et les conditions de séchage.' },
    { q: 'Comment traitez-vous taches, poils, cuir et odeurs ?', a: 'Nous évaluons la matière et la cause des traces. Le détachage, l’injection-extraction ou la vapeur sont choisis selon la compatibilité. Le soin du cuir et le traitement des odeurs sont étudiés sur demande, selon l’état.' },
    { q: `Faites-vous le nettoyage de flotte ${place} et quel délai prévoir ?`, a: 'Sur demande. Donnez le nombre de véhicules, leurs horaires et les consignes du site. Nous confirmons un calendrier par groupe et le premier créneau disponible.' }
  ];
}
