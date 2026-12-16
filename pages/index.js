import { useState, useEffect } from 'react';
import Head from 'next/head';

const COUNTRIES = {
  SA: { name: '🇸🇦 السعودية (SAR)', currency: 'SAR', piRate: 2.5 },
  AE: { name: '🇦🇪 الإمارات (AED)', currency: 'AED', piRate: 2.45 },
  US: { name: '🇺🇸 عالمي / أمريكا (USD)', currency: 'USD', piRate: 0.67 },
  EU: { name: '🇪🇺 أوروبا (EUR)', currency: 'EUR', piRate: 0.62 },
  EG: { name: '🇪🇬 مصر (EGP)', currency: 'EGP', piRate: 32.5 }
};

const CATALOG = [
  { id: 'c1', name: '2026 Luxury Hybrid SUV AWD', store: 'AutoHub KSA / Haraj', country: 'SA', cat: 'cars', price: 145000, match: 96 },
  { id: 'c2', name: 'OEM Ceramic Brake Pads & Rotor Kit', store: 'RockAuto / eBay Motors', country: 'US', cat: 'cars', price: 120, match: 98 },
  { id: 'f1', name: 'Modern Emerald 3-Seater Sofa', store: 'Amazon.sa / Noon', country: 'SA', cat: 'furniture', price: 1850, match: 96 },
  { id: 'e1', name: 'Ultra-Wide 4K OLED Smart Monitor', store: 'Amazon.ae / Noon UAE', country: 'AE', cat: 'electronics', price: 2400, match: 97 },
  { id: 'c3', name: 'LED Matrix Headlight Assembly', store: 'AutoDoc Europe', country: 'EU', cat: 'cars', price: 310, match: 95 }
];

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [country, setCountry] = useState('ALL');
  const [cat, setCat] = useState('all');
  const [results, setResults] = useState([]);
  const [user, setUser] = useState(null);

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

  const toPi = (price, c) => Math.max(1, Math.round((price / (COUNTRIES[c]?.piRate || 1)) * 10) / 10);

  const search = () => {
    if (!prompt.trim()) return;
    let list = CATALOG.filter(i => (country === 'ALL' || i.country === country) && (cat === 'all' || i.cat === cat));
    setResults(list.length ? list : CATALOG);
  };

  const buy = async (item) => {
    const pi = toPi(item.price, item.country);
    const cur = COUNTRIES[item.country].currency;
    if (!window?.Pi) return alert(`Total: ${pi} Pi (${item.price} ${cur})`);
    try {
      await window.Pi.createPayment({
        amount: pi,
        memo: `${item.name} (${item.price} ${cur})`,
        metadata: { id: item.id, store: item.store, cur }
      }, {
        onReadyForServerApproval: () => {},
        onReadyForServerCompletion: (id, tx) => alert(`Done! TX: ${tx}`),
        onCancel: () => {},
        onError: (e) => console.error(e)
      });
    } catch (e) { console.error(e); }
  };

  const links = () => {
    const q = encodeURIComponent(prompt);
    if (country === 'SA') return [
      { n: 'Amazon.sa ↗', u: `https://amazon.sa{q}`, bg: '#ff9900', c: '#000' },
      { n: 'Noon KSA ↗', u: `https://noon.com{q}`, bg: '#feee00', c: '#000' },
      { n: 'حراج السيارات والقطع ↗', u: `https://haraj.com.sa{q}`, bg: '#1e8449', c: '#fff' }
    ];
    if (country === 'AE') return [
      { n: 'Amazon.ae ↗', u: `https://amazon.ae{q}`, bg: '#ff9900', c: '#000' },
      { n: 'Noon UAE ↗', u: `https://noon.com{q}`, bg: '#feee00', c: '#000' }
    ];
    return [
      { n: 'Amazon Global ↗', u: `https://amazon.com{q}`, bg: '#ff9900', c: '#000' },
      { n: 'eBay Motors & Parts ↗', u: `https://ebay.com{q}`, bg: '#e53238', c: '#fff' },
      { n: 'Google Shopping ↗', u: `https://google.com{q}`, bg: '#4285f4', c: '#fff' }
    ];
  };

  return (
    <div style={{ backgroundColor: '#121016', color: '#fff', minHeight: '100vh', padding: '18px', fontFamily: 'sans-serif' }}>
      <Head><title>Visual AI Shop — Global & Local Pi Marketplace</title></Head>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        <div>
          <h1 style={{ color: '#f5b041', margin: 0, fontSize: '22px' }}>Visual AI Shop</h1>
          <p style={{ color: '#aaa', margin: '3px 0 0', fontSize: '12px' }}>Global & Local Stores • Auto Currency to Pi</p>
        </div>
        <button onClick={connectWallet} style={{ backgroundColor: '#6c3483', color: '#fff', border: 'none', padding: '9px 12px', borderRadius: '8px', fontWeight: 'bold', fontSize: '12px' }}>
          {user ? `@${user.username}` : 'Connect Pi Wallet'}
        </button>
      </div>

      <div style={{ backgroundColor: '#1e1b24', padding: '10px', borderRadius: '8px', marginBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '12px', color: '#ccc' }}>🌍 دولة المتجر والعملة:</span>
        <select value={country} onChange={e => setCountry(e.target.value)} style={{ backgroundColor: '#121016', color: '#f5b041', border: '1px solid #444', padding: '6px', borderRadius: '6px', fontSize: '12px' }}>
          <option value="ALL">🌐 عالمي + محلي (كل العملات)</option>
          <option value="SA">🇸🇦 السعودية (SAR)</option>
          <option value="AE">🇦🇪 الإمارات (AED)</option>
          <option value="US">🇺🇸 أمريكا / عالمي (USD)</option>
          <option value="EU">🇪🇺 أوروبا (EUR)</option>
          <option value="EG">🇪🇬 مصر (EGP)</option>
        </select>
      </div>

      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', marginBottom: '12px' }}>
        {[['all', '🌐 الكل'], ['cars', '🚗 سيارات وقطع غيار'], ['electronics', '📱 إلكترونيات'], ['furniture', '🛋️ أثاث']].map(([id, label]) => (
          <button key={id} onClick={() => setCat(id)} style={{ backgroundColor: cat === id ? '#f5b041' : '#1e1b24', color: cat === id ? '#121016' : '#ddd', border: '1px solid #333', padding: '7px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', whiteSpace: 'nowrap' }}>{label}</button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '18px' }}>
        <input value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="ابحث عن منتج، سيارة، أو قطعة غيار..." style={{ flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid #444', backgroundColor: '#1e1b24', color: '#fff' }} />
        <button onClick={search} style={{ backgroundColor: '#a04000', color: '#fff', border: 'none', padding: '12px 16px', borderRadius: '8px', fontWeight: 'bold' }}>بحث AI</button>
      </div>

      {results.map(item => {
        const info = COUNTRIES[item.country];
        const pi = toPi(item.price, item.country);
        return (
          <div key={item.id} style={{ backgroundColor: '#1e1b24', padding: '14px', borderRadius: '10px', marginBottom: '12px', border: '1px solid #2e2938' }}>
            <h4 style={{ margin: '0 0 5px' }}>{item.name}</h4>
            <p style={{ margin: '0 0 8px', color: '#bbb', fontSize: '12px' }}>المتجر: <strong>{item.store}</strong> ({info.name}) • تطابق: {item.match}%</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #2c2538', paddingTop: '10px' }}>
              <div>
                <div style={{ color: '#f5b041', fontWeight: 'bold', fontSize: '17px' }}>{pi} Pi</div>
                <div style={{ color: '#aaa', fontSize: '12px' }}>سعر المتجر: <strong>{item.price.toLocaleString()} {info.currency}</strong></div>
              </div>
              <button onClick={() => buy(item)} style={{ backgroundColor: '#6c3483', color: '#fff', border: 'none', padding: '9px 14px', borderRadius: '6px', fontWeight: 'bold' }}>شراء بـ Pi</button>
            </div>
          </div>
        );
      })}

      {results.length > 0 && (
        <div style={{ backgroundColor: '#191620', padding: '14px', borderRadius: '10px', border: '1px dashed #555' }}>
          <p style={{ margin: '0 0 10px', fontSize: '12px', color: '#ccc' }}>بحث مباشر في المتاجر ({country === 'ALL' ? 'عالمي' : COUNTRIES[country].name}):</p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {links().map((l, i) => <a key={i} href={l.u} target="_blank" rel="noreferrer" style={{ backgroundColor: l.bg, color: l.c, padding: '7px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold', textDecoration: 'none' }}>{l.n}</a>)}
          </div>
        </div>
      )}
    </div>
  );
}
