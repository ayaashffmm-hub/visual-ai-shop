import { useState, useEffect } from 'react';
import Head from 'next/head';

const MARKETS = {
  SA: {
    name: '🇸🇦 السعودية', lang: 'ar', dir: 'rtl', currency: 'SAR', piRate: 2.5,
    labels: {
      title: 'Visual AI Shop', sub: 'تسوق عالمي ومحلي بالذكاء الاصطناعي وعملة Pi',
      wallet: 'ربط محفظة Pi', country: 'بلد المشتري:', scope: 'نطاق المتجر:',
      all: 'الكل', local: 'متاجر محلية 🏠', global: 'متاجر عالمية 🌐',
      searchPh: 'ابحث عن منتج، سيارة، أو رقم قطعة (VIN/OEM)...', searchBtn: 'بحث AI',
      shippingTitle: 'اختر شركة الشحن (محلي / عالمي):', itemPrice: 'سعر المنتج:',
      shipPrice: 'تكلفة الشحن:', total: 'الإجمالي شامل الشحن:', buyBtn: 'شراء الآن بـ Pi'
    },
    shipping: [
      { id: 'smsa', name: 'سمسا إكسبريس (SMSA محلي)', fee: 28, days: '1-2 يوم' },
      { id: 'aramex', name: 'أرامكس (Aramex محلي/خليجي)', fee: 35, days: '2-3 أيام' },
      { id: 'spl', name: 'سبل البريد السعودي (SPL)', fee: 20, days: '3-5 أيام' },
      { id: 'dhl', name: 'DHL Express (شحن دولي سريع)', fee: 110, days: '3-5 أيام' }
    ]
  },
  AE: {
    name: '🇦🇪 الإمارات', lang: 'ar', dir: 'rtl', currency: 'AED', piRate: 2.45,
    labels: {
      title: 'Visual AI Shop', sub: 'تسوق عالمي ومحلي بالذكاء الاصطناعي وعملة Pi',
      wallet: 'ربط محفظة Pi', country: 'بلد المشتري:', scope: 'نطاق المتجر:',
      all: 'الكل', local: 'متاجر محلية 🏠', global: 'متاجر عالمية 🌐',
      searchPh: 'ابحث عن منتج، سيارة، أو رقم قطعة (VIN/OEM)...', searchBtn: 'بحث AI',
      shippingTitle: 'اختر شركة الشحن (محلي / عالمي):', itemPrice: 'سعر المنتج:',
      shipPrice: 'تكلفة الشحن:', total: 'الإجمالي شامل الشحن:', buyBtn: 'شراء الآن بـ Pi'
    },
    shipping: [
      { id: 'aramex_ae', name: 'أرامكس الإمارات (Aramex)', fee: 25, days: '1-2 يوم' },
      { id: 'fetchr', name: 'فيتشر / توصيل محلي سريع', fee: 20, days: 'نفس اليوم' },
      { id: 'fedex_ae', name: 'FedEx International (شحن عالمي)', fee: 105, days: '3-5 أيام' }
    ]
  },
  EG: {
    name: '🇪🇬 مصر', lang: 'ar', dir: 'rtl', currency: 'EGP', piRate: 32.5,
    labels: {
      title: 'Visual AI Shop', sub: 'تسوق عالمي ومحلي بالذكاء الاصطناعي وعملة Pi',
      wallet: 'ربط محفظة Pi', country: 'بلد المشتري:', scope: 'نطاق المتجر:',
      all: 'الكل', local: 'متاجر محلية 🏠', global: 'متاجر عالمية 🌐',
      searchPh: 'ابحث عن منتج، سيارة، أو رقم قطعة (VIN/OEM)...', searchBtn: 'بحث AI',
      shippingTitle: 'اختر شركة الشحن (محلي / عالمي):', itemPrice: 'سعر المنتج:',
      shipPrice: 'تكلفة الشحن:', total: 'الإجمالي شامل الشحن:', buyBtn: 'شراء الآن بـ Pi'
    },
    shipping: [
      { id: 'bosta', name: 'بوسطة (Bosta شحن محلي)', fee: 65, days: '1-3 أيام' },
      { id: 'aramex_eg', name: 'أرامكس مصر (Aramex)', fee: 90, days: '2-4 أيام' },
      { id: 'dhl_eg', name: 'DHL Global (شحن دولي)', fee: 950, days: '4-6 أيام' }
    ]
  },
  US: {
    name: '🇺🇸 USA / Global', lang: 'en', dir: 'ltr', currency: 'USD', piRate: 0.67,
    labels: {
      title: 'Visual AI Shop', sub: 'Localized & Global AI Shopping with Pi Payments',
      wallet: 'Connect Pi Wallet', country: 'Buyer Country:', scope: 'Store Scope:',
      all: 'All', local: 'Local Stores 🏠', global: 'Global Stores 🌐',
      searchPh: 'Search product, car, or VIN/OEM part...', searchBtn: 'AI Search',
      shippingTitle: 'Select Shipping Carrier (Local / Global):', itemPrice: 'Item Price:',
      shipPrice: 'Shipping Fee:', total: 'Total with Shipping:', buyBtn: 'Buy Now with Pi'
    },
    shipping: [
      { id: 'ups', name: 'UPS Ground (Domestic Local)', fee: 12, days: '2-4 days' },
      { id: 'fedex_us', name: 'FedEx Priority (Express)', fee: 24, days: '1-2 days' },
      { id: 'dhl_us', name: 'DHL Worldwide Express', fee: 45, days: '3-5 days' }
    ]
  },
  FR: {
    name: '🇫🇷 France / EU', lang: 'fr', dir: 'ltr', currency: 'EUR', piRate: 0.62,
    labels: {
      title: 'Visual AI Shop', sub: 'Achats IA Locaux et Mondiaux avec Pi',
      wallet: 'Connecter Pi', country: 'Pays:', scope: 'Boutique:',
      all: 'Tout', local: 'Local 🏠', global: 'Mondial 🌐',
      searchPh: 'Rechercher un produit, pièce auto (VIN)...', searchBtn: 'Chercher',
      shippingTitle: 'Transporteur (Local / Mondial):', itemPrice: 'Prix:',
      shipPrice: 'Livraison:', total: 'Total TTC:', buyBtn: 'Payer en Pi'
    },
    shipping: [
      { id: 'colissimo', name: 'La Poste Colissimo (Local)', fee: 8, days: '2-3 jours' },
      { id: 'dhl_eu', name: 'DHL Europe & International', fee: 29, days: '2-4 jours' }
    ]
  }
};

const PRODUCTS = [
  { id: 'p1', nameAr: 'كنب مخملي أخضر زمردي 3 مقاعد', nameEn: 'Modern Emerald 3-Seater Sofa', store: 'Amazon.sa / Noon', country: 'SA', isGlobal: false, usdBase: 490, match: 97 },
  { id: 'p2', nameAr: 'طقم فحمات وهوبات سيراميك أصلية (OEM)', nameEn: 'OEM Ceramic Brake Pads & Rotor Kit', store: 'RockAuto / eBay Motors', country: 'US', isGlobal: true, usdBase: 120, match: 99 },
  { id: 'p3', nameAr: 'شاشة ألعاب ذكية 4K OLED عريضة', nameEn: 'Ultra-Wide 4K OLED Smart Monitor', store: 'Amazon Global / Noon', country: 'AE', isGlobal: true, usdBase: 640, match: 96 },
  { id: 'p4', nameAr: 'سيارة SUV هجينة دفع رباعي 2026', nameEn: '2026 Luxury Hybrid SUV AWD', store: 'AutoHub / حراج السيارات', country: 'SA', isGlobal: false, usdBase: 38500, match: 95 }
];

export default function Home() {
  const [buyerCountry, setBuyerCountry] = useState('SA');
  const [storeScope, setStoreScope] = useState('ALL');
  const [selectedCarrier, setSelectedCarrier] = useState('smsa');
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [user, setUser] = useState(null);

  const market = MARKETS[buyerCountry];
  const L = market.labels;

  useEffect(() => {
    setSelectedCarrier(market.shipping[0].id);
  }, [buyerCountry]);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.Pi) {
      window.Pi.init({ version: '2.0', sandbox: false });
    }
  }, []);

  const connectWallet = async () => {
    if (!window?.Pi) return alert('Open inside Pi Browser to connect wallet.');
    try {
      const auth = await window.Pi.authenticate(['payments', 'username'], () => {});
      setUser(auth.user);
    } catch (e) { console.error(e); }
  };

  const formatLocal = (usdAmount) => {
    const usdToLocal = { SA: 3.75, AE: 3.67, EG: 48.5, US: 1, FR: 0.92 };
    return Math.round(usdAmount * (usdToLocal[buyerCountry] || 1));
  };

  const toPi = (localAmount) => Math.max(0.5, Math.round((localAmount / market.piRate) * 10) / 10);

  const handleSearch = () => {
    if (!query.trim()) return;
    const filtered = PRODUCTS.filter((p) => {
      if (storeScope === 'LOCAL') return p.country === buyerCountry || !p.isGlobal;
      if (storeScope === 'GLOBAL') return p.isGlobal;
      return true;
    });
    setResults(filtered.length ? filtered : PRODUCTS);
  };

  const currentShipObj = market.shipping.find((s) => s.id === selectedCarrier) || market.shipping[0];

  const handleBuy = async (item) => {
    const localItem = formatLocal(item.usdBase);
    const localTotal = localItem + currentShipObj.fee;
    const piTotal = toPi(localTotal);
    const title = market.lang === 'ar' ? item.nameAr : item.nameEn;

    if (!window?.Pi) {
      return alert(`${L.total} ${piTotal} Pi (${localTotal.toLocaleString()} ${market.currency}) - ${currentShipObj.name}`);
    }
    try {
      await window.Pi.createPayment({
        amount: piTotal,
        memo: `${title} + ${currentShipObj.name} (${localTotal} ${market.currency})`,
        metadata: { itemId: item.id, carrier: currentShipObj.id, currency: market.currency }
      }, {
        onReadyForServerApproval: () => {},
        onReadyForServerCompletion: (id, tx) => alert(`Payment Completed! TXID: ${tx}`),
        onCancel: () => {},
        onError: (e) => console.error(e)
      });
    } catch (e) { console.error(e); }
  };

  return (
    <div dir={market.dir} style={{ backgroundColor: '#121016', color: '#fff', minHeight: '100vh', padding: '16px', fontFamily: 'sans-serif' }}>
      <Head><title>{L.title}</title></Head>

      {/* الرأس وربط المحفظة */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        <div>
          <h1 style={{ color: '#f5b041', margin: 0, fontSize: '21px' }}>{L.title}</h1>
          <p style={{ color: '#aaa', margin: '3px 0 0', fontSize: '12px' }}>{L.sub}</p>
        </div>
        <button onClick={connectWallet} style={{ backgroundColor: '#6c3483', color: '#fff', border: 'none', padding: '9px 12px', borderRadius: '8px', fontWeight: 'bold', fontSize: '12px' }}>
          {user ? `@${user.username}` : L.wallet}
        </button>
      </div>

      {/* اختيار بلد المشتري (يغيّر اللغة والعملة وشركات الشحن تلقائياً) */}
      <div style={{ backgroundColor: '#1e1b24', padding: '12px', borderRadius: '10px', marginBottom: '12px', border: '1px solid #2e2938' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <span style={{ fontSize: '13px', color: '#ddd' }}>🌍 {L.country}</span>
          <select value={buyerCountry} onChange={(e) => setBuyerCountry(e.target.value)} style={{ backgroundColor: '#121016', color: '#f5b041', border: '1px solid #555', padding: '6px 10px', borderRadius: '6px', fontWeight: 'bold' }}>
            {Object.entries(MARKETS).map(([code, m]) => (
              <option key={code} value={code}>{m.name} ({m.currency})</option>
            ))}
          </select>
        </div>

        {/* خيار العميل: متجر محلي أو عالمي */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '13px', color: '#ddd' }}>🏪 {L.scope}</span>
          <div style={{ display: 'flex', gap: '6px' }}>
            {[['ALL', L.all], ['LOCAL', L.local], ['GLOBAL', L.global]].map(([sc, lbl]) => (
