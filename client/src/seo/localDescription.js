const quoteSentences = [
  'Demandez votre devis de nettoyage à EMAS.',
  'Demandez un devis EMAS selon la surface et les accès du site.',
  'Contactez EMAS pour un devis adapté à la surface, aux accès et à vos horaires.',
  'Indiquez les surfaces, les accès et vos disponibilités pour obtenir un devis auprès d’EMAS.',
  'Demandez un devis à EMAS en précisant les surfaces à nettoyer, les accès et vos disponibilités.'
];

export function buildLocalDescription(summary, areaPhrase) {
  const opening = `${summary} ${areaPhrase}.`;
  const matching = quoteSentences.find((sentence) => {
    const len = opening.length + 1 + sentence.length;
    return len >= 120 && len <= 155;
  });
  const candidate = matching ? `${opening} ${matching}` : `${opening} ${quoteSentences[0]}`;
  if (candidate.length <= 155) return candidate;
  const shortFallback = `${opening} Devis gratuit EMAS.`;
  if (shortFallback.length <= 155) return shortFallback;
  return `${candidate.slice(0, 152).replace(/\s+\S*$/, '')}...`;
}

const finalSeoTitleLength = (raw) => {
  const len = raw.trim().length;
  if (len <= 43) return len + 17;
  if (len <= 53) return len + 7;
  return len;
};

export function optimizeServiceSeoTitle(baseTitle, minPrice, includeCity = false) {
  const clean = baseTitle.trim();
  if (finalSeoTitleLength(clean) >= 50 && clean.length <= 60) return clean;
  const priceTag = minPrice ? `dès ${minPrice} DH` : 'Devis gratuit';
  const candidates = [
    includeCity && minPrice ? `${clean} à Casablanca ${priceTag}` : '',
    includeCity && minPrice ? `${clean} Casablanca ${priceTag}` : '',
    minPrice ? `${clean} – Devis ${priceTag}` : '',
    `${clean} ${priceTag}`,
    `${clean} – ${priceTag}`
  ].filter(Boolean);

  for (const candidate of candidates) {
    const finalLen = finalSeoTitleLength(candidate);
    if (finalLen >= 50 && finalLen <= 60 && candidate.length <= 60) {
      return candidate;
    }
  }
  return clean.slice(0, 60);
}
