import { useId } from 'react';
import { formatStartingPrice, indicativeQuoteNote, indicativeQuoteNoteAr, quoteRates } from '../data/quoteEstimates';

export default function IndicativePricingTable({ heading, services, individual = false, language = 'fr' }) {
  const id = useId();
  const arabic = language === 'ar';
  const rows = services.flatMap((service) => {
    const plan = quoteRates[service.slug];
    if (!plan) return [];
    const equipment = service.pricingEquipment || (Array.isArray(service.equipment)
      ? service.equipment.slice(0, 2).map(({ name }) => name).join(', ')
      : service.equipment);
    const inclusions = arabic ? 'معدات ومنتجات ملائمة للأسطح المتفق عليها' : equipment || 'Matériel et produits adaptés aux surfaces convenues';
    const unitRate = plan.unit === 'surface' || plan.unit === 'vitrage';
    const perGlass = plan.unit === 'vitrage';
    const unitLabel = arabic ? (perGlass ? 'اللوح الزجاجي' : 'المساحة المعالجة') : (perGlass ? 'Par vitrage' : 'Surface traitée');
    const unitPrice = formatStartingPrice(plan.rate, !perGlass, language);
    const baseRow = { title: service.title, inclusions, price: formatStartingPrice(plan.minimum, false, language) };
    return [
      baseRow,
      ...(individual && unitRate ? [{
        title: `${unitLabel} (${arabic ? 'حسب الحد الأدنى للتدخل' : 'minimum de passage applicable'})`,
        inclusions,
        price: perGlass ? `${unitPrice} / ${arabic ? 'لوح زجاجي' : 'vitrage'}` : unitPrice
      }] : [])
    ];
  });

  return (
    <section className="container py-5" aria-labelledby={`${id}-heading`} lang={arabic ? 'ar-MA' : 'fr'} dir={arabic ? 'rtl' : 'ltr'}>
      <h2 className="h3 fw-bold text-primary" id={`${id}-heading`}>{heading}</h2>
      <p id={`${id}-note`}>{arabic ? indicativeQuoteNoteAr : indicativeQuoteNote}</p>
      {individual && services[0]?.pricingScope && !arabic && <p>{services[0].pricingScope}</p>}
      <div className="table-responsive">
        <table className="table table-bordered align-middle mb-0" aria-describedby={`${id}-note`}>
          <caption className="visually-hidden">{heading}</caption>
          <thead className="table-light">
            <tr>
              <th scope="col">{arabic ? 'الخدمة / المساحة' : 'Prestation / Surface'}</th>
              <th scope="col">{arabic ? 'المعدات والمنتجات المشمولة' : 'Matériel & Produits inclus'}</th>
              <th scope="col">{arabic ? 'تقدير استرشادي' : 'Tarif indicatif'}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ title, inclusions, price }) => (
              <tr key={title}>
                <th scope="row">{title}</th>
                <td>{inclusions}</td>
                <td className="fw-semibold text-nowrap">{price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
