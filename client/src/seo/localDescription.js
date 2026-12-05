const quoteSentences = [
  'Demandez votre devis de nettoyage à EMAS.',
  'Demandez un devis EMAS selon la surface et les accès du site.',
  'Contactez EMAS pour un devis adapté à la surface, aux accès et à vos horaires.',
  'Indiquez les surfaces, les accès et vos disponibilités pour obtenir un devis auprès d’EMAS.',
  'Demandez un devis à EMAS en précisant les surfaces à nettoyer, les accès et vos disponibilités.'
];

export function buildLocalDescription(summary, areaPhrase) {
  const opening = `${summary} ${areaPhrase}.`;
  const ending = quoteSentences.find((sentence) => opening.length + 1 + sentence.length >= 140)
    ?? quoteSentences.at(-1);
  return `${opening} ${ending}`;
}
