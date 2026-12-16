import { useState, useEffect } from 'react';
import Head from 'next/head';

const MARKETS = {
  SA: {
    name: '🇸🇦 السعودية', dir: 'rtl', currency: 'SAR', piRate: 2.5,
    labels: { sub: 'تسوق عالمي ومحلي بالذكاء الاصطناعي وعملة Pi', wallet: 'ربط محفظة Pi', country: 'بلد المشتري:', scope: 'نطاق المتجر:', all: 'الكل', local: 'متاجر محلية 🏠', global: 'متاجر عالمية 🌐', searchPh: 'ابحث عن منتج، سيارة، أو رقم قطعة (VIN)...', searchBtn: 'بحث AI', shipTitle: 'شركة الشحن (محلي / عالمي):', itemP: 'سعر المنتج:', shipP: 'تكلفة الشحن:', total: 'الإجمالي شامل الشحن:', buy: 'شراء الآن بـ Pi' },
    shipping: [
      { id: 'smsa', name: 'سمسا إكسبريس (SMSA محلي)', fee: 28, days: '1-2 يوم' },
      { id: 'aramex', name: 'أرامكس (Aramex محلي/خليجي)', fee: 35, days: '2-3 أيام' },
      { id: 'dhl', name: 'DHL Express (شحن دولي)', fee: 110, days: '3-5 أيام' }
    ]
  },
  AE: {
    name: '🇦🇪 الإمارات', dir: 'rtl', currency: 'AED', piRate: 2.45,
    labels: { sub: 'تسوق عالمي ومحلي بالذكاء الاصطناعي وعملة Pi', wallet: 'ربط محفظة Pi', country: 'بلد المشتري:', scope: 'نطاق المتجر:', all: 'الكل', local: 'متاجر محلية 🏠', global: 'متاجر عالمية 🌐', searchPh: 'ابحث عن منتج أو قطعة غيار...', searchBtn: 'بحث AI', shipTitle: 'شركة الشحن:', itemP: 'سعر المنتج:', shipP: 'تكلفة الشحن:', total: 'الإجمالي:', buy: 'شراء الآن بـ Pi' },
    shipping: [
      { id: 'aramex_ae', name: 'أرامكس الإمارات (محلي)', fee: 25, days: '1-2 يوم' },
      { id: 'fedex_ae', name: 'FedEx International (عالمي)', fee: 105, days: '3-5 أيام' }
    ]
  },
  US: {
    name: '🇺🇸 USA / Global', dir: 'ltr', currency: 'USD', piRate: 0.67,
    labels: { sub: 'Localized & Global AI Shopping with Pi', wallet: 'Connect Pi', country: 'Country:', scope: 'Scope:', all: 'All', local: 'Local 🏠', global: 'Global 🌐', searchPh: 'Search product, car, or VIN/OEM...', searchBtn: 'Search', shipTitle: 'Shipping Carrier:', itemP: 'Item:', shipP: 'Shipping:', total: 'Total:', buy: 'Buy with Pi' },
    shipping: [
      { id: 'ups', name: 'UPS Ground (Local)', fee: 12, days: '2-4 days' },
      { id: 'dhl_us', name: 'DHL Worldwide Express', fee: 45, days: '3-5 days' }
    ]
  }
};

const PRODUCTS = [
  { id: 'p1', ar: 'كنب مخملي أخضر زمردي 3 مقاعد', en: 'Modern Emerald 3-Seater Sofa', store: 'Amazon.sa / Noon', isGlobal: false, usd: 490 },
  { id: 'p2', ar: 'طقم فحمات وهوبات سيراميك أصلية (OEM)', en: 'OEM Ceramic Brake Pads Kit', store: 'RockAuto / eBay Motors', isGlobal: true, usd: 120 },
  { id: 'p3', ar: 'شاشة ألعاب ذكية 4K OLED عريضة', en: 'Ultra-Wide 4K OLED Monitor', store: 'Amazon Global / Noon', isGlobal: true, usd: 640 },
  { id: 'p4', ar: 'سيارة SUV هجينة دفع رباعي 2026', en: '2026 Luxury Hybrid SUV AWD', store: 'AutoHub / حراج السيارات', isGlobal: false, usd: 38500 }
];

export default function Home() {
  const [country, setCountry] = useState('SA');
  const [scope, setScope] = useState('ALL');
  const [carrier, setCarrier] = useState('smsa');
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [user, setUser] = useState(null);

  const m = MARKETS[country];
  const L = m.labels;

  useEffect(() => { setCarrier(m.shipping[0].id); }, [country]);
  useEffect(() => { if (typeof window !== 'undefined' && window.Pi) window.Pi.init({ version: '2.0', sandbox: false }); }, []);

  const connect = async () => {
    if (!window?.Pi) return alert('Open inside Pi Browser');
    try { const a = await window.Pi.authenticate(['payments', 'username'], () => {}); setUser(a.user); } catch (e) {}
  };

  const toLocal = (usd) => Math.round(usd * ({ SA: 3.75, AE: 3.67, US: 1 }[country] || 1));
  const toPi = (loc) => Math.max(0.5, Math.round((loc / m.piRate) * 10) / 10);

  const search = () => {
    if (!query.trim()) return;
    const list = PRODUCTS.filter(p => scope === 'LOCAL' ? !p.isGlobal : scope === 'GLOBAL' ? p.isGlobal : true);
    setResults(list.length ? list : PRODUCTS);
  };

  const shipObj = m.shipping.find(s => s.id === carrier) || m.shipping[0];

  const buy = async (item) => {
    const totalLoc = toLocal(item.usd) + shipObj.fee;
    const totalPi = toPi(totalLoc);
    const name = m.dir === 'rtl' ? item.ar : item.en;
    if (!window?.Pi) return alert(`${L.total} ${totalPi} Pi (${totalLoc} ${m.currency})`);
    try {
      await window.Pi.createPayment({ amount: totalPi, memo: `${name} + ${shipObj.name}`, metadata: { id: item.id } }, {
        onReadyForServerApproval: () => {}, onReadyForServerCompletion: (id, tx) => alert(`Done: ${tx}`), onCancel: () => {}, onError: () => {}
      });
    } catch (e) {}
  };

  return (
    <div dir={m.dir} style={{ backgroundColor: '#121016', color: '#fff', minHeight: '100vh', padding: '16px', fontFamily: 'sans-serif' }}>
      <Head><title>Visual AI Shop</title></Head>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <div><h1 style={{ color: '#f5b041', margin: 0, fontSize: '20px' }}>Visual AI Shop</h1><p style={{ color: '#aaa', margin: '2px 0 0', fontSize: '11px' }}>{L.sub}</p></div>
        <button onClick={connect} style={{ backgroundColor: '#6c3483', color: '#fff', border: 'none', padding: '8px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold' }}>{user ? `@${user.username}` : L.wallet}</button>
      </div>

      <div style={{ backgroundColor: '#1e1b24', padding: '10px', borderRadius: '8px', marginBottom: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: '12px' }}>🌍 {L.country}</span>
          <select value={country} onChange={e => setCountry(e.target.value)} style={{ backgroundColor: '#121016', color: '#f5b041', border: '1px solid #555', padding: '5px', borderRadius: '6px' }}>
            {Object.entries(MARKETS).map(([k, v]) => <option key={k} value={k}>{v.name} ({v.currency})</option>)}
          </select>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '12px' }}>🏪 {L.scope}</span>
          <div style={{ display: 'flex', gap: '5px' }}>
            {[['ALL', L.all], ['LOCAL', L.local], ['GLOBAL', L.global]].map(([k, lbl]) => (
              <button key={k} onClick={() => setScope(k)} style={{ backgroundColor: scope === k ? '#f5b041' : '#121016', color: scope === k ? '#000' : '#ccc', border: '1px solid #444', padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold' }}>{lbl}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ backgroundColor: '#191620', padding: '10px', borderRadius: '8px', marginBottom: '12px' }}>
        <div style={{ fontSize: '12px', color: '#f5b041', marginBottom: '6px' }}>🚚 {L.shipTitle}</div>
        <select value={carrier} onChange={e => setCarrier(e.target.value)} style={{ width: '100%', backgroundColor: '#121016', color: '#fff', border: '1px solid #555', padding: '8px', borderRadius: '6px', fontSize: '12px' }}>
          {m.shipping.map(s => <option key={s.id} value={s.id}>{s.name} — {s.fee} {m.currency} ({toPi(s.fee)} Pi) | {s.days}</option>)}
        </select>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder={L.searchPh} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #444', backgroundColor: '#1e1b24', color: '#fff' }} />
        <button onClick={search} style={{ backgroundColor: '#a04000', color: '#fff', border: 'none', padding: '10px 14px', borderRadius: '8px', fontWeight: 'bold' }}>{L.searchBtn}</button>
      </div>

      {results.map(item => {
        const pLoc = toLocal(item.usd);
        const totLoc = pLoc + shipObj.fee;
        const totPi = toPi(totLoc);
        return (
          <div key={item.id} style={{ backgroundColor: '#1e1b24', padding: '12px', borderRadius: '10px', marginBottom: '10px', border: '1px solid #2e2938' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
              <strong style={{ fontSize: '14px' }}>{m.dir === 'rtl' ? item.ar : item.en}</strong>
              <span style={{ backgroundColor: item.isGlobal ? '#1b4f72' : '#145a32', padding: '2px 7px', borderRadius: '5px', fontSize: '10px' }}>{item.isGlobal ? L.global : L.local}</span>
            </div>
            <div style={{ fontSize: '11px', color: '#aaa', marginBottom: '8px' }}>{item.store}</div>
            <div style={{ backgroundColor: '#141218', padding: '8px', borderRadius: '6px', fontSize: '12px', marginBottom: '8px' }}>
              <div>{L.itemP} {pLoc.toLocaleString()} {m.currency} | {L.shipP} {shipObj.fee} {m.currency}</div>
              <div style={{ color: '#f5b041', fontWeight: 'bold', marginTop: '4px' }}>{L.total} {totPi} Pi ({totLoc.toLocaleString()} {m.currency})</div>
            </div>
            <button onClick={() => buy(item)} style={{ width: '100%', backgroundColor: '#6c3483', color: '#fff', border: 'none', padding: '9px', borderRadius: '6px', fontWeight: 'bold' }}>{L.buy} ({totPi} Pi)</button>
          </div>
        );
      })}
    </div>
  );
}
