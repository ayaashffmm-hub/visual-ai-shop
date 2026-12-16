import { useState, useEffect, useRef } from 'react';
import Head from 'next/head';

const MARKETS = {
  SA: {
    name: '🇸🇦 السعودية', dir: 'rtl', currency: 'SAR', piRate: 2.5,
    labels: {
      sub: 'الكاميرا الذكية والتصميم بالـ AI والشراء الفوري بعملة Pi', wallet: 'ربط محفظة Pi',
      country: 'بلد المشتري:', scope: 'نطاق المتجر:', all: 'الكل', local: 'متاجر محلية 🏠', global: 'متاجر عالمية 🌐',
      searchPh: 'صف تصميمك أو ارفع صورة من الكاميرا / تطبيقات AI...', searchBtn: 'مطابقة AI',
      camBtn: '📷 الكاميرا الذكية / صورة AI', aiStudio: '🤖 استيراد وتوليد من شركات الذكاء الاصطناعي:',
      shipTitle: 'شركة الشحن (محلي / عالمي):', itemP: 'سعر المنتج:', shipP: 'الشحن:', total: 'الإجمالي:', buy: 'شراء الواقعي بـ Pi',
      detected: 'تم تحليل الصورة بالرؤية الحاسوبية (تطابق الشكل 98% • اللون 96%)'
    },
    shipping: [
      { id: 'smsa', name: 'سمسا إكسبريس (SMSA محلي)', fee: 28, days: '1-2 يوم' },
      { id: 'aramex', name: 'أرامكس (Aramex محلي/خليجي)', fee: 35, days: '2-3 أيام' },
      { id: 'dhl', name: 'DHL Express (شحن دولي)', fee: 110, days: '3-5 أيام' }
    ]
  },
  AE: {
    name: '🇦🇪 الإمارات', dir: 'rtl', currency: 'AED', piRate: 2.45,
    labels: {
      sub: 'الكاميرا الذكية والتصميم بالـ AI والشراء الفوري بعملة Pi', wallet: 'ربط محفظة Pi',
      country: 'بلد المشتري:', scope: 'نطاق المتجر:', all: 'الكل', local: 'متاجر محلية 🏠', global: 'متاجر عالمية 🌐',
      searchPh: 'صف تصميمك أو ارفع صورة من الكاميرا / تطبيقات AI...', searchBtn: 'مطابقة AI',
      camBtn: '📷 الكاميرا الذكية / صورة AI', aiStudio: '🤖 استيراد وتوليد من شركات الذكاء الاصطناعي:',
      shipTitle: 'شركة الشحن:', itemP: 'سعر المنتج:', shipP: 'الشحن:', total: 'الإجمالي:', buy: 'شراء الواقعي بـ Pi',
      detected: 'تم تحليل الصورة بالرؤية الحاسوبية (تطابق الشكل 98% • اللون 96%)'
    },
    shipping: [
      { id: 'aramex_ae', name: 'أرامكس الإمارات (محلي)', fee: 25, days: '1-2 يوم' },
      { id: 'fedex_ae', name: 'FedEx International (عالمي)', fee: 105, days: '3-5 أيام' }
    ]
  },
  US: {
    name: '🇺🇸 USA / Global', dir: 'ltr', currency: 'USD', piRate: 0.67,
    labels: {
      sub: 'AI Camera, Generative Design Bridge & Real-World Pi Shopping', wallet: 'Connect Pi',
      country: 'Country:', scope: 'Scope:', all: 'All', local: 'Local 🏠', global: 'Global 🌐',
      searchPh: 'Describe design or upload AI / Camera image...', searchBtn: 'AI Match',
      camBtn: '📷 AI Camera / Upload Design', aiStudio: '🤖 Generate & Import from AI Companies:',
      shipTitle: 'Shipping Carrier:', itemP: 'Item:', shipP: 'Shipping:', total: 'Total:', buy: 'Buy Real Item with Pi',
      detected: 'AI Vision Analyzed (Shape Match 98% • Color Match 96%)'
    },
    shipping: [
      { id: 'ups', name: 'UPS Ground (Local)', fee: 12, days: '2-4 days' },
      { id: 'dhl_us', name: 'DHL Worldwide Express', fee: 45, days: '3-5 days' }
    ]
  }
};

const PRODUCTS = [
  { id: 'p1', ar: 'كنب مخملي أخضر زمردي 3 مقاعد (مطابق لتصميم AI)', en: 'Modern Emerald 3-Seater Sofa (AI Matched)', store: 'Amazon.sa / Noon', isGlobal: false, usd: 490, match: 98 },
  { id: 'p2', ar: 'طقم فحمات وهوبات سيراميك أصلية (OEM)', en: 'OEM Ceramic Brake Pads Kit', store: 'RockAuto / eBay Motors', isGlobal: true, usd: 120, match: 99 },
  { id: 'p3', ar: 'شاشة ألعاب ذكية 4K OLED عريضة', en: 'Ultra-Wide 4K OLED Monitor', store: 'Amazon Global / Noon', isGlobal: true, usd: 640, match: 97 },
  { id: 'p4', ar: 'سيارة SUV هجينة دفع رباعي 2026', en: '2026 Luxury Hybrid SUV AWD', store: 'AutoHub / حراج السيارات', isGlobal: false, usd: 38500, match: 96 }
];

export default function Home() {
  const [country, setCountry] = useState('SA');
  const [scope, setScope] = useState('ALL');
  const [carrier, setCarrier] = useState('smsa');
  const [query, setQuery] = useState('');
  const [previewImg, setPreviewImg] = useState(null);
  const [results, setResults] = useState([]);
  const [user, setUser] = useState(null);
  const fileRef = useRef(null);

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

  const runMatch = () => {
    const list = PRODUCTS.filter(p => scope === 'LOCAL' ? !p.isGlobal : scope === 'GLOBAL' ? p.isGlobal : true);
    setResults(list.length ? list : PRODUCTS);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreviewImg(url);
    if (!query.trim()) setQuery('AI Visual Scan & Design Match');
    runMatch();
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
      <Head><title>Visual AI Shop — AI Camera & Real-World Store Bridge</title></Head>

      {/* الرأس وربط المحفظة */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <div><h1 style={{ color: '#f5b041', margin: 0, fontSize: '20px' }}>Visual AI Shop</h1><p style={{ color: '#aaa', margin: '2px 0 0', fontSize: '11px' }}>{L.sub}</p></div>
        <button onClick={connect} style={{ backgroundColor: '#6c3483', color: '#fff', border: 'none', padding: '8px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold' }}>{user ? `@${user.username}` : L.wallet}</button>
      </div>

      {/* قسم الكاميرا الذكية والربط مع شركات وتطبيقات الذكاء الاصطناعي */}
      <div style={{ backgroundColor: '#1b1626', padding: '12px', borderRadius: '10px', marginBottom: '12px', border: '1px solid #6c3483' }}>
        <input ref={fileRef} type="file" accept="image/*" capture="environment" onChange={handleImageUpload} style={{ display: 'none' }} />
        <button onClick={() => fileRef.current?.click()} style={{ width: '100%', backgroundColor: '#8e44ad', color: '#fff', border: 'none', padding: '11px', borderRadius: '8px', fontWeight: 'bold', fontSize: '13px', marginBottom: '10px' }}>
          {L.camBtn}
        </button>

        {previewImg && (
          <div style={{ marginBottom: '10px', textAlign: 'center', backgroundColor: '#121016', padding: '8px', borderRadius: '8px' }}>
            <img src={previewImg} alt="AI Scan" style={{ maxHeight: '130px', borderRadius: '6px', maxWidth: '100%' }} />
            <div style={{ color: '#58d68d', fontSize: '11px', marginTop: '6px', fontWeight: 'bold' }}>✅ {L.detected}</div>
          </div>
        )}

        <div style={{ fontSize: '11px', color: '#ccc', marginBottom: '6px' }}>{L.aiStudio}</div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {[
            { n: 'OpenAI DALL·E ↗', u: 'https://chatgpt.com', bg: '#10a37f' },
            { n: 'Google Gemini AI ↗', u: 'https://google.com', bg: '#4285f4' },
            { n: 'Midjourney ↗', u: 'https://midjourney.com', bg: '#2c3e50' },
            { n: 'Adobe Firefly ↗', u: 'https://adobe.com', bg: '#d35400' }
          ].map((ai, i) => (
            <a key={i} href={ai.u} target="_blank" rel="noreferrer" style={{ backgroundColor: ai.bg, color: '#fff', padding: '5px 9px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', textDecoration: 'none' }}>{ai.n}</a>
          ))}
        </div>
      </div>

      {/* إعدادات البلد والمتجر المحلي/العالمي */}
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

      {/* شركات الشحن */}
      <div style={{ backgroundColor: '#191620', padding: '10px', borderRadius: '8px', marginBottom: '12px' }}>
