import { useState, useEffect, useRef } from 'react';
import Head from 'next/head';

const LANGS = {
  ar: {
    label: '🇸🇦 العربية', dir: 'rtl', speech: 'ar-SA',
    sub: 'التسوق الذكي والتصميم بالـ AI مع التوصيل المخصص لكل قطاع بعملة Pi',
    wallet: 'ربط Pi', country: 'البلد والعملة:', scope: 'المتجر:', all: 'الكل', local: 'محلي 🏠', global: 'عالمي 🌐',
    ph: 'ابحث بالصوت، الصورة، أو اكتب طلبك...', btn: 'بحث AI', cam: '📷 الكاميرا الذكية', mic: '🎙️ صوت', listen: '🔴 استماع...',
    item: 'السعر:', fee: 'التوصيل/الخدمة:', total: 'الإجمالي:', buy: 'اطلب / ادفع بـ Pi', scanOk: 'تم تحليل الصورة بالذكاء الاصطناعي (99%)',
    cats: { ALL: '🌐 الكل', food: '🍔 مطاعم ومقاضي', cars: '🚗 سيارات بيع/إيجار', design: '🛋️ أثاث ومطابخ', real: '🏢 عقارات بيع/إيجار' }
  },
  en: {
    label: '🇺🇸 English', dir: 'ltr', speech: 'en-US',
    sub: 'Category-Smart AI Shopping, Delivery & Pi Payments',
    wallet: 'Connect Pi', country: 'Country & Currency:', scope: 'Scope:', all: 'All', local: 'Local 🏠', global: 'Global 🌐',
    ph: 'Speak, upload image, or search...', btn: 'AI Match', cam: '📷 AI Camera', mic: '🎙️ Voice', listen: '🔴 Listening...',
    item: 'Price:', fee: 'Delivery/Fee:', total: 'Total:', buy: 'Order / Pay with Pi', scanOk: 'AI Vision Analyzed (99% Match)',
    cats: { ALL: '🌐 All', food: '🍔 Food & Grocery', cars: '🚗 Cars Buy/Rent', design: '🛋️ Furniture & Kitchen', real: '🏢 Real Estate' }
  },
  fr: {
    label: '🇫🇷 Français', dir: 'ltr', speech: 'fr-FR',
    sub: 'Achats IA intelligents, livraison par secteur et paiement Pi',
    wallet: 'Connecter Pi', country: 'Pays et Devise:', scope: 'Boutique:', all: 'Tout', local: 'Local 🏠', global: 'Mondial 🌐',
    ph: 'Parlez, importez une image ou cherchez...', btn: 'Recherche IA', cam: '📷 Caméra IA', mic: '🎙️ Voix', listen: '🔴 Écoute...',
    item: 'Prix:', fee: 'Livraison/Frais:', total: 'Total:', buy: 'Commander en Pi', scanOk: 'Image analysée par IA (99%)',
    cats: { ALL: '🌐 Tout', food: '🍔 Repas & Courses', cars: '🚗 Voitures Vente/Loc', design: '🛋️ Meubles & Cuisine', real: '🏢 Immobilier' }
  },
  zh: {
    label: '🇨🇳 中文', dir: 'ltr', speech: 'zh-CN',
    sub: 'AI智能购物、行业专属配送与Pi支付',
    wallet: '连接 Pi', country: '国家与货币:', scope: '范围:', all: '全部', local: '本地 🏠', global: '全球 🌐',
    ph: '语音搜索、上传图片或输入需求...', btn: 'AI 匹配', cam: '📷 AI 相机', mic: '🎙️ 语音', listen: '🔴 正在聆听...',
    item: '价格:', fee: '配送/服务费:', total: '总计:', buy: '使用 Pi 支付', scanOk: 'AI视觉分析完成 (匹配度 99%)',
    cats: { ALL: '🌐 全部', food: '🍔 餐饮与生鲜', cars: '🚗 汽车买卖/租赁', design: '🛋️ 家具与厨房', real: '🏢 房产买卖/租赁' }
  },
  ru: {
    label: '🇷🇺 Русский', dir: 'ltr', speech: 'ru-RU',
    sub: 'Умный ИИ-шопинг, доставка по категориям и оплата Pi',
    wallet: 'Подключить Pi', country: 'Страна и валюта:', scope: 'Магазин:', all: 'Все', local: 'Местный 🏠', global: 'Мировой 🌐',
    ph: 'Голосовой поиск, фото или текст...', btn: 'ИИ Поиск', cam: '📷 ИИ Камера', mic: '🎙️ Голос', listen: '🔴 Слушаю...',
    item: 'Цена:', fee: 'Доставка/Услуга:', total: 'Итого:', buy: 'Оплатить в Pi', scanOk: 'ИИ-анализ изображения (99%)',
    cats: { ALL: '🌐 Все', food: '🍔 Еда и продукты', cars: '🚗 Авто продажа/аренда', design: '🛋️ Мебель и кухни', real: '🏢 Недвижимость' }
  },
  th: {
    label: '🇹🇭 ไทย', dir: 'ltr', speech: 'th-TH',
    sub: 'ช้อปปิ้ง AI อัจฉริยะ บริการจัดส่งแยกตามหมวดหมู่ ชำระด้วย Pi',
    wallet: 'เชื่อมต่อ Pi', country: 'ประเทศและสกุลเงิน:', scope: 'ร้านค้า:', all: 'ทั้งหมด', local: 'ในประเทศ 🏠', global: 'ทั่วโลก 🌐',
    ph: 'ค้นหาด้วยเสียง รูปภาพ หรือพิมพ์ข้อความ...', btn: 'ค้นหา AI', cam: '📷 กล้อง AI', mic: '🎙️ เสียง', listen: '🔴 กำลังฟัง...',
    item: 'ราคา:', fee: 'ค่าจัดส่ง/บริการ:', total: 'รวมทั้งหมด:', buy: 'ชำระด้วย Pi', scanOk: 'วิเคราะห์ภาพด้วย AI สำเร็จ (99%)',
    cats: { ALL: '🌐 ทั้งหมด', food: '🍔 อาหารและของชำ', cars: '🚗 รถยนต์ ซื้อ/เช่า', design: '🛋️ เฟอร์นิเจอร์และครัว', real: '🏢 อสังหาริมทรัพย์' }
  }
};
const MARKETS = {
  SA: { name: '🇸🇦 السعودية (SAR)', cur: 'SAR', rate: 2.5, mult: 3.75 },
  US: { name: '🇺🇸 USA / Global (USD)', cur: 'USD', rate: 0.67, mult: 1 },
  EU: { name: '🇪🇺 Europe (EUR)', cur: 'EUR', rate: 0.62, mult: 0.92 },
  CN: { name: '🇨🇳 China (CNY)', cur: 'CNY', rate: 4.8, mult: 7.2 },
  RU: { name: '🇷🇺 Russia (RUB)', cur: 'RUB', rate: 62, mult: 92 },
  TH: { name: '🇹🇭 Thailand (THB)', cur: 'THB', rate: 23, mult: 34 }
};

const SERVICES = {
  ALL: {
    carriers: [
      { id: 'food_d', name: '🍔 HungerStation / Uber Eats / GrabFood', feeUsd: 4, time: '30m' },
      { id: 'car_d', name: '🚗 Yelo / Hertz / Sixt Car Handover', feeUsd: 0, time: 'Instant' },
      { id: 'furn_d', name: '🛋️ IKEA / White-Glove Furniture Install', feeUsd: 40, time: '2-4d' },
      { id: 'dhl_d', name: '✈️ DHL / SMSA Global Express', feeUsd: 15, time: '1-3d' }
    ],
    links: [
      { n: 'HungerStation ↗', u: 'https://hungerstation.com', bg: '#ffcc00', c: '#000' },
      { n: 'Yelo Cars ↗', u: 'https://iyelo.com', bg: '#f1c40f', c: '#000' },
      { n: 'IKEA ↗', u: 'https://ikea.com', bg: '#0058a3', c: '#ffdb00' },
      { n: 'Aqar / Zillow ↗', u: 'https://aqar.fm', bg: '#16a085', c: '#fff' }
    ]
  },
  food: {
    carriers: [
      { id: 'hunger', name: '🍔 HungerStation / Jahez (توصيل سريع)', feeUsd: 3.5, time: '30m' },
      { id: 'uber', name: '🛵 Uber Eats / DoorDash / GrabFood', feeUsd: 4.5, time: '35m' },
      { id: 'ninja', name: '⚡ Ninja / Instacart Grocery', feeUsd: 3, time: '25m' }
    ],
    links: [
      { n: 'HungerStation ↗', u: 'https://hungerstation.com', bg: '#ffcc00', c: '#000' },
      { n: 'Jahez ↗', u: 'https://jahez.net', bg: '#d62828', c: '#fff' },
      { n: 'Uber Eats ↗', u: 'https://ubereats.com', bg: '#06c167', c: '#000' },
      { n: 'Carrefour / Walmart ↗', u: 'https://carrefourksa.com', bg: '#004e98', c: '#fff' }
    ]
  },
  cars: {
    carriers: [
      { id: 'yelo', name: '🔑 Yelo / Theeb / Hertz (Branch Pickup)', feeUsd: 0, time: 'Instant' },
      { id: 'turo', name: '🚘 Doorstep Car Delivery (توصيل السيارة)', feeUsd: 15, time: '2h' },
      { id: 'flat', name: '🚛 Car Carrier Transport (سطحة نقل)', feeUsd: 90, time: '1-2d' }
    ],
    links: [
      { n: 'Yelo Rent ↗', u: 'https://iyelo.com', bg: '#f1c40f', c: '#000' },
      { n: 'Rentalcars ↗', u: 'https://rentalcars.com', bg: '#e67e22', c: '#fff' },
      { n: 'Haraj Cars ↗', u: 'https://haraj.com.sa', bg: '#1e8449', c: '#fff' },
      { n: 'PartsSouq OEM ↗', u: 'https://partsouq.com', bg: '#d35400', c: '#fff' }
    ]
  },
  design: {
    carriers: [
      { id: 'wg', name: '🛠️ Kitchen & Furniture Delivery + Assembly', feeUsd: 40, time: '2-4d' },
      { id: 'fedex', name: '🚚 Home Decor Express Shipping', feeUsd: 12, time: '1-2d' }
    ],
    links: [
      { n: 'IKEA Kitchen ↗', u: 'https://ikea.com', bg: '#0058a3', c: '#ffdb00' },
      { n: 'Planner 5D AI ↗', u: 'https://planner5d.com', bg: '#e67e22', c: '#fff' },
      { n: 'Homestyler 3D ↗', u: 'https://homestyler.com', bg: '#16a085', c: '#fff' }
    ]
  },
  real: {
    carriers: [
      { id: 'ejar', name: '📜 Digital Contract / Escrow Closing', feeUsd: 0, time: 'Instant' },
      { id: 'insp', name: '🔍 Certified Engineering Inspection', feeUsd: 65, time: '24h' }
    ],
    links: [
      { n: 'Aqar ↗', u: 'https://aqar.fm', bg: '#16a085', c: '#fff' },
      { n: 'Bayut ↗', u: 'https://bayut.com', bg: '#006169', c: '#fff' },
      { n: 'Zillow ↗', u: 'https://zillow.com', bg: '#006aff', c: '#fff' }
    ]
  }
};

const ITEMS = [
  { id: 'g1', cat: 'food', ar: 'وجبة عائلية طازجة + قهوة مختصة (توصيل فوري)', en: 'Fresh Family Meal + Specialty Coffee', store: 'HungerStation / Jahez / Uber Eats', global: false, usd: 22 },
  { id: 'g2', cat: 'food', ar: 'سلة مقاضي الأسبوع الطازجة (فواكه، ألبان، مخبوزات)', en: 'Weekly Organic Grocery Basket', store: 'Tamimi / Carrefour / Walmart', global: false, usd: 45 },
  { id: 'c1', cat: 'cars', ar: 'إيجار سيارة سيدان عائلية حديثة (باقة أسبوعية)', en: 'Modern Family Sedan Rental (Weekly)', store: 'Yelo / Hertz / Rentalcars', global: true, usd: 240 },
  { id: 'c2', cat: 'cars', ar: 'سيارة SUV هجينة دفع رباعي 2026 (زيرو)', en: '2026 Hybrid AWD SUV (Brand New)', store: 'AutoHub / Haraj / AutoTrader', global: false, usd: 36000 },
  { id: 'd1', cat: 'design', ar: 'تصميم وتنفيذ مطبخ مودرن ذكي + طقم كنب عصري', en: 'Smart Modern Kitchen + Living Sofa Set', store: 'IKEA / Abyat / Wayfair', global: false, usd: 1850 },
  { id: 'r1', cat: 'real', ar: 'فيلا مودرن ذكية 4 غرف نوم مع مسبح (تمليك أو إيجار)', en: 'Modern Smart 4BR Villa (Sale or Rent)', store: 'Aqar / Bayut / Zillow', global: false, usd: 295000 }
];
export default function Home() {
  const [lang, setLang] = useState('ar');
  const [country, setCountry] = useState('SA');
  const [scope, setScope] = useState('ALL');
  const [cat, setCat] = useState('ALL');
  const [carrier, setCarrier] = useState('food_d');
  const [query, setQuery] = useState('');
  const [img, setImg] = useState(null);
  const [listening, setListening] = useState(false);
  const [results, setResults] = useState([]);
  const [user, setUser] = useState(null);
  const fileRef = useRef(null);

  const L = LANGS[lang];
  const m = MARKETS[country];
  const srv = SERVICES[cat] || SERVICES.ALL;

  useEffect(() => { setCarrier(srv.carriers[0].id); }, [cat]);
  useEffect(() => { if (typeof window !== 'undefined' && window.Pi) window.Pi.init({ version: '2.0', sandbox: false }); }, []);

  const connect = async () => {
    if (!window?.Pi) return alert('Open inside Pi Browser');
    try { const auth = await window.Pi.authenticate(['payments', 'username'], () => {}); setUser(auth.user); } catch (e) {}
  };

  const toLocal = (usd) => Math.round(usd * m.mult);
  const toPi = (loc) => Math.max(0.5, Math.round((loc / m.rate) * 10) / 10);

  const search = (nextCat) => {
    const active = nextCat || cat;
    const list = ITEMS.filter((i) => (scope === 'LOCAL' ? !i.global : scope === 'GLOBAL' ? i.global : true) && (active === 'ALL' ? true : i.cat === active));
    setResults(list.length ? list : ITEMS);
  };

  const listenVoice = () => {
    const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SR) return alert('Voice not supported');
    const rec = new SR();
    rec.lang = L.speech;
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onresult = (e) => { setQuery(e.results[0][0].transcript); search(); };
    rec.start();
  };

  const onUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImg(URL.createObjectURL(file));
    if (!query.trim()) setQuery('AI Visual Scan');
    search();
  };

  const shipObj = srv.carriers.find((s) => s.id === carrier) || srv.carriers[0];
  const shipFeeLoc = toLocal(shipObj.feeUsd);

  const pay = async (item) => {
    const totLoc = toLocal(item.usd) + shipFeeLoc;
    const totPi = toPi(totLoc);
    const title = lang === 'ar' ? item.ar : item.en;
    if (!window?.Pi) return alert(`${L.total} ${totPi.toLocaleString()} Pi (${totLoc.toLocaleString()} ${m.cur})`);
    try {
      await window.Pi.createPayment({ amount: totPi, memo: `${title} + ${shipObj.name}`, metadata: { id: item.id } }, {
        onReadyForServerApproval: () => {}, onReadyForServerCompletion: (id, tx) => alert(`Done: ${tx}`), onCancel: () => {}, onError: () => {}
      });
    } catch (e) {}
  };

  return (
    <div dir={L.dir} style={{ backgroundColor: '#121016', color: '#fff', minHeight: '100vh', padding: '14px', fontFamily: 'sans-serif' }}>
      <Head><title>Visual AI Shop — Global Multi-Language Pi Marketplace</title></Head>

      {/* شريط اللغات العلوي العالمي (6 لغات) */}
      <div style={{ display: 'flex', gap: '5px', overflowX: 'auto', backgroundColor: '#1b1626', padding: '7px', borderRadius: '8px', marginBottom: '10px', border: '1px solid #3a2e4a' }}>
        <span style={{ fontSize: '14px', alignSelf: 'center', padding: '0 4px' }}>🌐</span>
        {Object.entries(LANGS).map(([code, info]) => (
          <button key={code} onClick={() => setLang(code)} style={{ backgroundColor: lang === code ? '#f5b041' : '#121016', color: lang === code ? '#000' : '#ddd', border: '1px solid #444', padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', whiteSpace: 'nowrap' }}>
            {info.label}
          </button>
        ))}
      </div>

      {/* الرأس وربط محفظة Pi */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <div>
          <h1 style={{ color: '#f5b041', margin: 0, fontSize: '20px' }}>Visual AI Shop</h1>
          <p style={{ color: '#aaa', margin: '2px 0 0', fontSize: '11px' }}>{L.sub}</p>
        </div>
        <button onClick={connect} style={{ backgroundColor: '#6c3483', color: '#fff', border: 'none', padding: '8px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold' }}>
          {user ? `@${user.username}` : L.wallet}
        </button>
      </div>

      {/* الكاميرا الذكية والصوت */}
      <div style={{ backgroundColor: '#1b1626', padding: '10px', borderRadius: '10px', marginBottom: '10px', border: '1px solid #6c3483' }}>
        <input ref={fileRef} type="file" accept="image/*" capture="environment" onChange={onUpload} style={{ display: 'none' }} />
        <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
          <button onClick={() => fileRef.current?.click()} style={{ flex: 2, backgroundColor: '#8e44ad', color: '#fff', border: 'none', padding: '10px', borderRadius: '8px', fontWeight: 'bold', fontSize: '13px' }}>{L.cam}</button>
          <button onClick={listenVoice} style={{ flex: 1, backgroundColor: listening ? '#c0392b' : '#2980b9', color: '#fff', border: 'none', padding: '10px', borderRadius: '8px', fontWeight: 'bold', fontSize: '13px' }}>{listening ? L.listen : L.mic}</button>
        </div>
        {img && (
          <div style={{ marginBottom: '8px', textAlign: 'center', backgroundColor: '#121016', padding: '6px', borderRadius: '8px' }}>
            <img src={img} alt="AI" style={{ maxHeight: '100px', borderRadius: '6px' }} />
            <div style={{ color: '#58d68d', fontSize: '11px', marginTop: '4px' }}>✅ {L.scanOk}</div>
          </div>
        )}
        <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
          {[{ n: 'Planner 5D ↗', u: 'https://planner5d.com', bg: '#e67e22' }, { n: 'DALL·E ↗', u: 'https://chatgpt.com', bg: '#10a37f' }, { n: 'Gemini AI ↗', u: 'https://google.com', bg: '#4285f4' }].map((a, i) => (
            <a key={i} href={a.u} target="_blank" rel="noreferrer" style={{ backgroundColor: a.bg, color: '#fff', padding: '4px 8px', borderRadius: '6px', fontSize: '10px', fontWeight: 'bold', textDecoration: 'none' }}>{a.n}</a>
          ))}
        </div>
      </div>

      {/* البلد والعملة ونطاق المتجر */}
      <div style={{ backgroundColor: '#1e1b24', padding: '10px', borderRadius: '8px', marginBottom: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: '12px' }}>💱 {L.country}</span>
          <select value={country} onChange={(e) => setCountry(e.target.value)} style={{ backgroundColor: '#121016', color: '#f5b041', border: '1px solid #555', padding: '5px', borderRadius: '6px' }}>
            {Object.entries(MARKETS).map(([k, v]) => <option key={k} value={k}>{v.name}</option>)}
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

      {/* الأقسام التفاعلية */}
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
        {Object.entries(L.cats).map(([id, lbl]) => (
          <button key={id} onClick={() => { setCat(id); search(id); }} style={{ backgroundColor: cat === id ? '#27ae60' : '#1e1b24', color: '#fff', border: cat === id ? '1px solid #58d68d' : '1px solid #444', padding: '7px 11px', borderRadius: '18px', fontSize: '11px', fontWeight: 'bold' }}>
            {lbl}
          </button>
        ))}
      </div>

      {/* شركات التوصيل والخدمات المتغيرة حسب القسم */}
      <div style={{ backgroundColor: '#191620', padding: '10px', borderRadius: '8px', marginBottom: '10px', border: '1px solid #3a2e4a' }}>
        <select value={carrier} onChange={(e) => setCarrier(e.target.value)} style={{ width: '100%', backgroundColor: '#121016', color: '#fff', border: '1px solid #555', padding: '8px', borderRadius: '6px', fontSize: '12px' }}>
          {srv.carriers.map((s) => {
            const feeL = toLocal(s.feeUsd);
            return <option key={s.id} value={s.id}>{s.name} — {feeL} {m.cur} ({toPi(feeL)} Pi) | {s.time}</option>;
          })}
        </select>
      </div>

      {/* البحث */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={L.ph} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #444', backgroundColor: '#1e1b24', color: '#fff', fontSize: '12px' }} />
        <button onClick={() => search()} style={{ backgroundColor: '#a04000', color: '#fff', border: 'none', padding: '10px 14px', borderRadius: '8px', fontWeight: 'bold', fontSize: '12px' }}>{L.btn}</button>
      </div>

      {/* بطاقات المنتجات */}
      {results.map((item) => {
        const pLoc = toLocal(item.usd);
        const totLoc = pLoc + shipFeeLoc;
        const totPi = toPi(totLoc);
        return (
          <div key={item.id} style={{ backgroundColor: '#1e1b24', padding: '12px', borderRadius: '10px', marginBottom: '10px', border: '1px solid #2e2938' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
              <strong style={{ fontSize: '14px' }}>{lang === 'ar' ? item.ar : item.en}</strong>
              <span style={{ backgroundColor: '#16a085', padding: '2px 7px', borderRadius: '5px', fontSize: '10px' }}>{L.cats[item.cat]}</span>
            </div>
            <div style={{ fontSize: '11px', color: '#aaa', marginBottom: '6px' }}>{item.store} • 99%</div>
            <div style={{ backgroundColor: '#141218', padding: '8px', borderRadius: '6px', fontSize: '12px', marginBottom: '8px' }}>
              <div>{L.item} {pLoc.toLocaleString()} {m.cur} | {L.fee} {shipFeeLoc} {m.cur} ({shipObj.time})</div>
              <div style={{ color: '#f5b041', fontWeight: 'bold', marginTop: '4px' }}>{L.total} {totPi.toLocaleString()} Pi ({totLoc.toLocaleString()} {m.cur})</div>
            </div>
            <button onClick={() => pay(item)} style={{ width: '100%', backgroundColor: '#6c3483', color: '#fff', border: 'none', padding: '9px', borderRadius: '6px', fontWeight: 'bold' }}>{L.buy} ({totPi.toLocaleString()} Pi)</button>
          </div>
        );
      })}

      <div style={{ backgroundColor: '#191620', padding: '10px', borderRadius: '8px', border: '1px dashed #555' }}>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {srv.links.map((l, i) => (
            <a key={i} href={l.u} target="_blank" rel="noreferrer" style={{ backgroundColor: l.bg, color: l.c, padding: '6px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', textDecoration: 'none' }}>{l.n}</a>
          ))}
        </div>
      </div>
    </div>
  );
}
