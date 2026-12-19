import { useEffect, useId, useRef, useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { localAreas, serviceAreaGroups } from '../data/localServiceAreas';
import { detailedServices } from '../data/servicesData';
import { contactLinks, trackConversion } from '../utils/contactLinks';

export default function QuickQuoteForm({ initialArea = '', initialService = '' }) {
  const { content, apiBaseUrl } = useSiteData();
  const prefix = useId();
  const phoneField = useRef(null);
  const submitting = useRef(false);
  const [service, setService] = useState(initialService);
  const [area, setArea] = useState(initialArea);
  const [surface, setSurface] = useState('');
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState('idle');
  const selectedArea = localAreas.find(({ slug }) => slug === area);
  const scope = selectedArea?.slug === 'maroc' ? 'Maroc (ville à préciser)' : selectedArea?.name;
  const quoteMessage = `Service : ${service}\nQuartier ou commune : ${scope}\nSurface approximative : ${surface} m²`;
  const { whatsapp } = contactLinks(content.phone);

  useEffect(() => {
    if (step === 2) phoneField.current?.focus();
  }, [step]);

  async function submit(event) {
    event.preventDefault();
    if (step === 1) {
      setStep(2);
      return;
    }
    if (submitting.current) return;
    submitting.current = true;
    setStatus('sending');

    try {
      const response = await fetch(`${apiBaseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Demande de devis rapide',
          phone: phone.trim(),
          service,
          title: 'Devis gratuit EMAS Nettoyage',
          message: quoteMessage
        }),
        signal: AbortSignal.timeout(12000)
      });
      if (!response.ok || !(await response.json()).success) throw new Error('Devis non reçu');
      setStatus('sent');
      trackConversion('form_quick_quote');
    } catch {
      setStatus('error');
    } finally {
      submitting.current = false;
    }
  }

  return (
    <section className="quick-quote-card" aria-labelledby={`${prefix}-title`}>
      <h2 id={`${prefix}-title`}>Demander un devis gratuit</h2>
      {status === 'sent' ? (
        <p role="status" className="mb-0">Votre demande a été reçue. EMAS vous recontactera au numéro communiqué.</p>
      ) : (
        <form onSubmit={submit}>
          <p className="quick-quote-step">Étape {step} sur 2 · {step === 1 ? 'Votre intervention' : 'Votre téléphone'}</p>
          {step === 1 ? (
            <>
              <label htmlFor={`${prefix}-service`}>Type de service</label>
              <select id={`${prefix}-service`} className="form-select" required value={service} onChange={(event) => setService(event.target.value)}>
                <option value="">Sélectionnez une prestation</option>
                {detailedServices.map(({ slug, title }) => <option key={slug} value={title}>{title}</option>)}
              </select>
              <label htmlFor={`${prefix}-area`}>Zone ou quartier</label>
              <select id={`${prefix}-area`} className="form-select" required value={area} onChange={(event) => setArea(event.target.value)}>
                <option value="">Sélectionnez votre zone</option>
                {serviceAreaGroups.map(({ label, areas }) => (
                  <optgroup key={label} label={label}>
                    {areas.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
                  </optgroup>
                ))}
              </select>
              <label htmlFor={`${prefix}-surface`}>Surface approximative (m²)</label>
              <input id={`${prefix}-surface`} className="form-control" type="number" min="1" step="any" required value={surface} onChange={(event) => setSurface(event.target.value)} />
              <button type="submit" className="btn quick-quote-submit w-100 mt-3">Continuer</button>
            </>
          ) : (
            <>
              <p className="small">{service} · {scope} · {surface} m²</p>
              <label htmlFor={`${prefix}-phone`}>Numéro de téléphone ou WhatsApp</label>
              <input
                id={`${prefix}-phone`} ref={phoneField} className="form-control" type="tel"
                autoComplete="tel" inputMode="tel" pattern="[+0-9 \-]{8,24}" required
                value={phone} onChange={(event) => setPhone(event.target.value)}
              />
              {status === 'error' && (
                <p role="alert" className="small mt-2 mb-0">L’envoi a échoué. Réessayez ou <a href={whatsapp(`Bonjour EMAS, je souhaite un devis.\n${quoteMessage}`)} onClick={() => trackConversion('whatsapp_quick_quote_fallback')}>continuez sur WhatsApp</a>.</p>
              )}
              <div className="d-flex gap-2 mt-3">
                <button type="button" className="btn btn-outline-secondary" disabled={status === 'sending'} onClick={() => { setStep(1); setStatus('idle'); }}>Retour</button>
                <button type="submit" className="btn quick-quote-submit flex-grow-1" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Envoi…' : 'Envoyer ma demande'}
                </button>
              </div>
            </>
          )}
        </form>
      )}
    </section>
  );
}
