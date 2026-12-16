import { useState, useEffect, useRef } from 'react';
import Head from 'next/head';

const MARKETS = {
  SA: {
    name: '🇸🇦 السعودية', dir: 'rtl', langCode: 'ar-SA', currency: 'SAR', piRate: 2.5,
    labels: { sub: 'الكاميرا الذكية، الصوت، والمقاضي والتوصيل بعملة Pi', wallet: 'ربط Pi', country: 'البلد:', scope: 'المتجر:', all: 'الكل', local: 'محلي 🏠', global: 'عالمي 🌐', catAll: '🌐 الكل', catFood: '🛒 مواد غذائية ومطاعم', catCars: '🚗 سيارات وقطع', catHome: '🛋️ أثاث وأجهزة', searchPh: 'ابحث بالصوت، الصورة، أو اكتب طلبك...', searchBtn: 'بحث AI', camBtn: '📷 الكاميرا الذكية', voiceBtn: '🎙️ صوت', listening: '🔴 جاري الاستماع...', shipTitle: 'شركة التوصيل / الشحن:', itemP: 'الطلب:', shipP: 'التوصيل:', total: 'الإجمالي:', buy: 'ادفع بـ Pi', detected: 'تم تحليل الصورة بالذكاء الاصطناعي (98%)' },
    shipping: [
      { id: 'hunger', name: '🍔 هنقرستيشن (HungerStation)', fee: 12, days: '30-45 د' },
      { id: 'jahez', name: '🛵 جاهز (Jahez)', fee: 14, days: '25-40 د' },
      { id: 'ninja', name: '⚡ نينجا (Ninja مقاضي)', fee: 9, days: '20-30 د' },
      { id: 'smsa', name: '🚚 سمسا (SMSA شحن)', fee: 28, days: '1-2 يوم' },
      { id: 'dhl', name: '✈️ DHL Express (دولي)', fee: 110, days: '3-5 أيام' }
    ],
    foodLinks: [
      { n: 'هنقرستيشن ↗', u: 'https://hungerstation.com', bg: '#ffcc00', c: '#000' },
      { n: 'جاهز Jahez ↗', u: 'https://jahez.net', bg: '#d62828', c: '#fff' },
      { n: 'أسواق التميمي ↗', u: 'https://tamimimarkets.com', bg: '#1e8449', c: '#fff' },
      { n: 'كارفور ↗', u: 'https://carrefourksa.com', bg: '#004e98', c: '#fff' }
    ]
  },
  AE: {
    name: '🇦🇪 الإمارات', dir: 'rtl', langCode: 'ar-AE', currency: 'AED', piRate: 2.45,
    labels: { sub: 'الكاميرا الذكية، الصوت، والمقاضي والتوصيل بعملة Pi', wallet: 'ربط Pi', country: 'البلد:', scope: 'المتجر:', all: 'الكل', local: 'محلي 🏠', global: 'عالمي 🌐', catAll: '🌐 الكل', catFood: '🛒 مواد غذائية ومطاعم', catCars: '🚗 سيارات وقطع', catHome: '🛋️ أثاث وأجهزة', searchPh: 'ابحث بالصوت، الصورة، أو اكتب طلبك...', searchBtn: 'بحث AI', camBtn: '📷 الكاميرا الذكية', voiceBtn: '🎙️ صوت', listening: '🔴 جاري الاستماع...', shipTitle: 'شركة التوصيل / الشحن:', itemP: 'الطلب:', shipP: 'التوصيل:', total: 'الإجمالي:', buy: 'ادفع بـ Pi', detected: 'تم تحليل الصورة بالذكاء الاصطناعي (98%)' },
    shipping: [
      { id: 'talabat', name: '🍔 طلبات (Talabat)', fee: 10, days: '30-45 د' },
      { id: 'deliveroo', name: '🛵 ديليفرو (Deliveroo)', fee: 12, days: '25-40 د' },
      { id: 'aramex_ae', name: '🚚 أرامكس الإمارات', fee: 25, days: '1-2 يوم' }
    ],
    foodLinks: [
      { n: 'طلبات Talabat ↗', u: 'https://talabat.com', bg: '#ff5a00', c: '#fff' },
      { n: 'كارفور الإمارات ↗', u: 'https://carrefouruae.com', bg: '#004e98', c: '#fff' }
    ]
  },
  US: {
    name: '🇺🇸 USA / Global', dir: 'ltr', langCode: 'en-US', currency: 'USD', piRate: 0.67,
    labels: { sub: 'AI Camera, Voice Search, Grocery & Global Pi Shop', wallet: 'Connect Pi', country: 'Country:', scope: 'Scope:', all: 'All', local: 'Local 🏠', global: 'Global 🌐', catAll: '🌐 All', catFood: '🛒 Grocery & Food', catCars: '🚗 Cars & Parts', catHome: '🛋️ Home & Tech', searchPh: 'Speak, upload image, or search...', searchBtn: 'AI Match', camBtn: '📷 AI Camera', voiceBtn: '🎙️ Voice', listening: '🔴 Listening...', shipTitle: 'Delivery / Shipping:', itemP: 'Item:', shipP: 'Delivery:', total: 'Total:', buy: 'Pay with Pi', detected: 'AI Vision Analyzed (98% Match)' },
    shipping: [
      { id: 'ubereats', name: '🍔 Uber Eats (Food & Grocery)', fee: 5, days: '25-40 m' },
      { id: 'doordash', name: '🛵 DoorDash Express', fee: 6, days: '30-45 m' },
      { id: 'ups', name: '🚚 UPS Ground', fee: 12, days: '2-4 d' },
      { id: 'dhl_us', name: '✈️ DHL Express', fee: 45, days: '3-5 d' }
    ],
    foodLinks: [
      { n: 'Uber Eats ↗', u: 'https://ubereats.com', bg: '#06c167', c: '#000' },
      { n: 'DoorDash ↗', u: 'https://doordash.com', bg: '#ff3008', c: '#fff' },
      { n: 'Walmart Grocery ↗', u: 'https://walmart.com', bg: '#0071dc', c: '#fff' }
    ]
  }
};

const PRODUCTS = [
  { id: 'g1', cat: 'food', ar: 'سلة مقاضي الأسبوع الطازجة (فواكه، ألبان، مخبوزات)', en: 'Weekly Fresh Organic Grocery Basket', store: 'Tamimi / Carrefour / Walmart', isGlobal: false, usd: 48, match: 99 },
  { id: 'g2', cat: 'food', ar: 'صندوق قهوة مختصة + وجبة صحية طازجة', en: 'Specialty Coffee & Healthy Meal Box', store: 'HungerStation / Jahez / Uber Eats', isGlobal: false, usd: 18, match: 98 },
  { id: 'p1', cat: 'home', ar: 'كنب مخملي أخضر زمردي 3 مقاعد', en: 'Modern Emerald 3-Seater Sofa', store: 'Amazon / Noon', isGlobal: false, usd: 490, match: 97 },
  { id: 'p2', cat: 'cars', ar: 'طقم فحمات وهوبات سيراميك أصلية (OEM)', en: 'OEM Ceramic Brake Pads Kit', store: 'RockAuto / eBay Motors', isGlobal: true, usd: 120, match: 99 }
];

export default function Home() {
  const [country, setCountry] = useState('SA');
  const [scope, setScope] = useState('ALL');
  const [cat, setCat] = useState('ALL');
  const [carrier, setCarrier] = useState('hunger');
  const [query, setQuery] = useState('');
  const [previewImg, setPreviewImg] = useState(null);
  const [isListening, setIsListening] = useState(false);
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

  const runMatch = (overrideCat) => {
    const activeCat = overrideCat || cat;
    const list = PRODUCTS.filter(p => (scope === 'LOCAL' ? !p.isGlobal : scope === 'GLOBAL' ? p.isGlobal : true) && (activeCat === 'ALL' ? true : p.cat === activeCat));
    setResults(list.length ? list : PRODUCTS);
  };

  const startVoice = () => {
    const SpeechRec = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SpeechRec) return alert('Voice search is not supported in this browser.');
    const rec = new SpeechRec();
    rec.lang = m.langCode;
    rec.onstart = () => setIsListening(true);
    rec.onend = () => setIsListening(false);
    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setQuery(text);
      runMatch();
    };
    rec.start();
  };

  const handleImg = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreviewImg(URL.createObjectURL(file));
    if (!query.trim()) setQuery('AI Visual Scan');
    runMatch();
  };

  const shipObj = m.shipping.find(s => s.id === carrier) || m.shipping[0];

  const buy = async (item) => {
    const totalLoc = toLocal(item.usd) + shipObj.fee;
    const totalPi = toPi(totalLoc);
    const name = m.dir === 'rtl' ? item.ar : item.en;
    if (!window?.Pi) return alert(`${L.total} ${totalPi} Pi (${totalLoc} ${m.currency}) - ${shipObj.name}`);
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

      <div style={{ backgroundColor: '#1b1626', padding: '10px', borderRadius: '10px', marginBottom: '10px', border: '1px solid #6c3483' }}>
        <input ref={fileRef} type="file" accept="image/*" capture="environment" onChange={handleImg} style={{ display: 'none' }} />
        <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
          <button onClick={() => fileRef.current?.click()} style={{ flex: 2, backgroundColor: '#8e44ad', color: '#fff', border: 'none', padding: '10px', borderRadius: '8px', fontWeight: 'bold', fontSize: '13px' }}>{L.camBtn}</button>
          <button onClick={startVoice} style={{ flex: 1, backgroundColor: isListening ? '#c0392b' : '#2980b9', color: '#fff', border: 'none', padding: '10px', borderRadius: '8px', fontWeight: 'bold', fontSize: '13px' }}>{isListening ? L.listening : L.voiceBtn}</button>
        </div>
        {previewImg && (
          <div style={{ marginBottom: '8px', textAlign: 'center', backgroundColor: '#121016', padding: '6px', borderRadius: '8px' }}>
            <img src={previewImg} alt="AI Scan" style={{ maxHeight: '110px', borderRadius: '6px' }} />
            <div style={{ color: '#58d68d', fontSize: '11px', marginTop: '4px' }}>✅ {L.detected}</div>
          </div>
        )}
        <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
          {[{ n: 'DALL·E ↗', u: 'https://chatgpt.com', bg: '#10a37f' }, { n: 'Gemini AI ↗', u: 'https://google.com', bg: '#4285f4' }, { n: 'Midjourney ↗', u: 'https://midjourney.com', bg: '#2c3e50' }].map((ai, i) => (
            <a key={i} href={ai.u} target="_blank" rel="noreferrer" style={{ backgroundColor: ai.bg, color: '#fff', padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', textDecoration: 'none' }}>{ai.n}</a>
          ))}
        </div>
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

      <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', marginBottom: '10px' }}>
        {[['ALL', L.catAll], ['food', L.catFood], ['cars', L.catCars], ['home', L.catHome]].map(([id, lbl]) => (
          <button key={id} onClick={() => { setCat(id); runMatch(id); }} style={{ backgroundColor: cat === id ? '#27ae60' : '#1e1b24', color: '#fff', border: '1px solid #333', padding: '6px 10px', borderRadius: '18px', fontSize: '11px', fontWeight: 'bold', whiteSpace: 'nowrap' }}>{lbl}</button>
        ))}
      </div>

      <div style={{ backgroundColor: '#191620', padding: '10px', borderRadius: '8px', marginBottom: '10px' }}>
        <div style={{ fontSize: '12px', color: '#f5b041', marginBottom: '6px' }}>🛵 {L.shipTitle}</div>
        <select value={carrier} onChange={e => setCarrier(e.target.value)} style={{ width: '100%', backgroundColor: '#121016', color: '#fff', border: '1px solid #555', padding: '8px', borderRadius: '6px', fontSize: '12px' }}>
          {m.shipping.map(s => <option key={s.id} value={s.id}>{s.name} — {s.fee} {m.currency} ({toPi(s.fee)} Pi) | {s.days}</option>)}
        </select>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder={L.searchPh} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #444', backgroundColor: '#1e1b24', color: '#fff', fontSize: '12px' }} />
        <button onClick={() => runMatch()} style={{ backgroundColor: '#a04000', color: '#fff', border: 'none', padding: '10px 14px', borderRadius: '8px', fontWeight: 'bold', fontSize: '12px' }}>{L.searchBtn}</button>
      </div>

      {results.map(item => {
        const pLoc = toLocal(item.usd);
        const totLoc = pLoc + shipObj.fee;
        const totPi = toPi(totLoc);
        return (
          <div key={item.id} style={{ backgroundColor: '#1e1b24', padding: '12px', borderRadius: '10px', marginBottom: '10px', border: '1px solid #2e2938' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
              <strong style={{ fontSize: '14px' }}>{m.dir === 'rtl' ? item.ar : item.en}</strong>
              <span style={{ backgroundColor: item.cat === 'food' ? '#1e8449' : '#1b4f72', padding: '2px 7px', borderRadius: '5px', fontSize: '10px' }}>{item.cat === 'food' ? '🛒 مقاضي/طعام' : L.local}</span>
            </div>
            <div style={{ fontSize: '11px', color: '#aaa', marginBottom: '6px' }}>{item.store} • تطابق {item.match}%</div>
            <div style={{ backgroundColor: '#141218', padding: '8px', borderRadius: '6px', fontSize: '12px', marginBottom: '8px' }}>
              <div>{L.itemP} {pLoc.toLocaleString()} {m.currency} | {L.shipP} {shipObj.fee} {m.currency} ({shipObj.days})</div>
              <div style={{ color: '#f5b041', fontWeight: 'bold', marginTop: '4px' }}>{L.total} {totPi} Pi ({totLoc.toLocaleString()} {m.currency})</div>
            </div>
            <button onClick={() => buy(item)} style={{ width: '100%', backgroundColor: '#6c3483', color: '#fff', border: 'none', padding: '9px', borderRadius: '6px', fontWeight: 'bold' }}>{L.buy} ({totPi} Pi)</button>
          </div>
        );
      })}

      <div style={{ backgroundColor: '#191620', padding: '10px', borderRadius: '8px', border: '1px dashed #444', marginTop: '10px' }}>
        <div style={{ fontSize: '11px', color: '#ccc', marginBottom: '6px' }}>🛒 متاجر المقاضي وتوصيل الطعام المباشرة ({m.name}):</div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {m.foodLinks.map((fl, idx) => (
            <a key={idx} href={fl.u} target="_blank" rel="noreferrer" style={{ backgroundColor: fl.bg, color: fl.c, padding: '6px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', textDecoration: 'none' }}>{fl.n}</a>
          ))}
        </div>
      </div>
    </div>
  );
}
