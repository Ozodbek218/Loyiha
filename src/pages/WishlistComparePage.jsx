import { useI18n } from '../context/I18nContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { formatUZS } from '../components/Icon.jsx';
import './WishlistComparePage.css';

const SPECS_MAP = {
  doors: {
    material: { uz: "Tabiiy yog'och", ru: "Натуральное дерево", en: "Solid wood" },
    dimensions: { uz: "210×90×4 sm", ru: "210×90×4 см", en: "210×90×4 cm" },
    hardware: { uz: "Blum / Hettich", ru: "Blum / Hettich", en: "Blum / Hettich" },
    finish: { uz: "Lak / Boyash", ru: "Лак / Покраска", en: "Lacquer / Paint" },
    made_in: { uz: "O'zbekiston", ru: "Узбекистан", en: "Uzbekistan" },
    weight: { uz: "~35 kg", ru: "~35 кг", en: "~35 kg" },
    delivery: { uz: "7-14 kun", ru: "7-14 дней", en: "7-14 days" },
    warranty: "5 yil",
  },
  kitchen: {
    material: { uz: "MDF / Yong'oq massivi", ru: "МДФ / Массив ореха", en: "MDF / Walnut solid" },
    dimensions: { uz: "300×60×90 sm", ru: "300×60×90 см", en: "300×60×90 cm" },
    hardware: { uz: "Blum Aventos", ru: "Blum Aventos", en: "Blum Aventos" },
    finish: { uz: "Emal / Shpon", ru: "Эмаль / Шпон", en: "Enamel / Veneer" },
    made_in: { uz: "O'zbekiston", ru: "Узбекистан", en: "Uzbekistan" },
    weight: { uz: "~120 kg", ru: "~120 кг", en: "~120 kg" },
    delivery: { uz: "21-35 kun", ru: "21-35 дней", en: "21-35 days" },
    warranty: "5 yil",
  },
  wardrobe: {
    material: { uz: "Laminat / DSP", ru: "Ламинат / ДСП", en: "Laminate / MDF" },
    dimensions: { uz: "240×180×60 sm", ru: "240×180×60 см", en: "240×180×60 cm" },
    hardware: { uz: "Hettich", ru: "Hettich", en: "Hettich" },
    finish: { uz: "Laminat / Oyna", ru: "Ламинат / Зеркало", en: "Laminate / Mirror" },
    made_in: { uz: "O'zbekiston", ru: "Узбекистан", en: "Uzbekistan" },
    weight: { uz: "~90 kg", ru: "~90 кг", en: "~90 kg" },
    delivery: { uz: "14-21 kun", ru: "14-21 дней", en: "14-21 days" },
    warranty: "3 yil",
  },
  office: {
    material: { uz: "Yong'oq shpon / MDF", ru: "Орех шпон / МДФ", en: "Walnut veneer / MDF" },
    dimensions: { uz: "160×80×75 sm", ru: "160×80×75 см", en: "160×80×75 cm" },
    hardware: { uz: "Hettich / Blum", ru: "Hettich / Blum", en: "Hettich / Blum" },
    finish: { uz: "Shpon / Lak", ru: "Шпон / Лак", en: "Veneer / Lacquer" },
    made_in: { uz: "O'zbekiston", ru: "Узбекистан", en: "Uzbekistan" },
    weight: { uz: "~60 kg", ru: "~60 кг", en: "~60 kg" },
    delivery: { uz: "14-28 kun", ru: "14-28 дней", en: "14-28 days" },
    warranty: "3 yil",
  },
  custom: {
    material: { uz: "Tanlangan", ru: "На выбор", en: "Custom" },
    dimensions: { uz: "Maxsus", ru: "Индивидуальные", en: "Custom" },
    hardware: { uz: "Tanlangan", ru: "На выбор", en: "Custom" },
    finish: { uz: "Tanlangan", ru: "На выбор", en: "Custom" },
    made_in: { uz: "O'zbekiston", ru: "Узбекистан", en: "Uzbekistan" },
    weight: { uz: "—", ru: "—", en: "—" },
    delivery: { uz: "14-35 kun", ru: "14-35 дней", en: "14-35 days" },
    warranty: "5 yil",
  },
};

function getSpecs(product) {
  const base = SPECS_MAP[product.category] || SPECS_MAP.custom;
  return {
    material: base.material,
    dimensions: base.dimensions,
    hardware: base.hardware,
    finish: base.finish,
    made_in: base.made_in,
    weight: base.weight,
    delivery: base.delivery,
    warranty: base.warranty,
  };
}

export function WishlistPage() {
  const { t, lang } = useI18n();
  const { products, wishlist, toggleWishlist, addToCart } = useStore();
  const list = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="compare-page-wrap">
      <div className="compare-page-container">
        <h1 className="compare-page-title">{t.wishlist_page.title}</h1>
        {list.length === 0 && <div className="compare-page-empty">{t.compare_page.empty}</div>}
        <div className="wishlist-list">
          {list.map(p => (
            <div key={p.id} className="wishlist-card">
              <img src={p.image} className="wishlist-card-img" alt="" />
              <div className="wishlist-card-info">
                <div className="wishlist-card-name">{p.name[lang]}</div>
                <div className="wishlist-card-price">{formatUZS(p.price)}</div>
              </div>
              <button onClick={() => addToCart(p.id)} className="wishlist-card-cart">{t.common.add_to_cart}</button>
              <button onClick={() => toggleWishlist(p.id)} className="wishlist-card-remove">✕</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ComparePage() {
  const { t, lang } = useI18n();
  const { products, compare, toggleCompare, addToCart } = useStore();
  const list = products.filter(p => compare.includes(p.id));

  const bestProduct = list.length > 0
    ? list.reduce((best, p) => (p.rating > best.rating ? p : best), list[0])
    : null;

  const specRows = [
    { key: 'price', label: t.compare_page.price, render: (p) => <span className="compare-val-price">{formatUZS(p.price)}</span> },
    { key: 'category', label: t.compare_page.category, render: (p) => t.categories[p.category] },
    { key: 'rating', label: t.compare_page.rating, render: (p) => (
      <span className="compare-stars">{'★'.repeat(Math.round(p.rating))} <span className="compare-rating-num">{p.rating}</span></span>
    )},
    { key: 'material', label: t.compare_page.material, render: (p) => getSpecs(p).material[lang] },
    { key: 'dimensions', label: t.compare_page.dimensions, render: (p) => getSpecs(p).dimensions[lang] },
    { key: 'hardware', label: t.compare_page.hardware, render: (p) => getSpecs(p).hardware[lang] },
    { key: 'finish', label: t.compare_page.finish, render: (p) => getSpecs(p).finish[lang] },
    { key: 'warranty', label: t.compare_page.warranty, render: (p) => getSpecs(p).warranty },
    { key: 'made_in', label: t.compare_page.made_in, render: (p) => getSpecs(p).made_in[lang] },
    { key: 'weight', label: t.compare_page.weight, render: (p) => getSpecs(p).weight[lang] },
    { key: 'delivery', label: t.compare_page.delivery, render: (p) => getSpecs(p).delivery[lang] },
    { key: 'stock', label: t.compare_page.stock, render: (p) => (
      <span className={`compare-status ${p.status === 'in_stock' ? 'compare-status--yes' : 'compare-status--order'}`}>
        {p.status === 'in_stock' ? t.compare_page.in_stock : t.compare_page.made_to_order}
      </span>
    )},
  ];

  return (
    <div className="compare-page-wrap">
      <div className="compare-page-container">
        <h1 className="compare-page-title">{t.compare_page.title}</h1>
        {list.length === 0 && <div className="compare-page-empty">{t.compare_page.empty}</div>}

        {list.length > 0 && (
          <div className="compare-table-wrap">
            {/* Product headers */}
            <div className="compare-header-row">
              <div className="compare-label-col"></div>
              {list.map(p => (
                <div key={p.id} className={`compare-product-header ${bestProduct?.id === p.id ? 'compare-product-header--best' : ''}`}>
                  {bestProduct?.id === p.id && <div className="compare-best-badge">{t.compare_page.best_choice}</div>}
                  <button onClick={() => toggleCompare(p.id)} className="compare-remove-btn">✕</button>
                  <img src={p.image} className="compare-product-img" alt="" />
                  <div className="compare-product-name">{p.name[lang]}</div>
                  <button onClick={() => addToCart(p.id)} className="compare-add-btn">{t.compare_page.add_to_cart}</button>
                </div>
              ))}
            </div>

            {/* Spec rows */}
            <div className="compare-specs">
              {specRows.map((row, i) => (
                <div key={row.key} className={`compare-row ${i % 2 === 0 ? 'compare-row--even' : ''}`}>
                  <div className="compare-label-col">{row.label}</div>
                  {list.map(p => (
                    <div key={p.id} className="compare-cell">
                      {row.render(p)}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommendation */}
        {bestProduct && (
          <div className="compare-recommendation">
            <div className="compare-rec-icon">✦</div>
            <div className="compare-rec-text">
              <strong>{bestProduct.name[lang]}</strong> — {t.compare_page.recommendation}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
