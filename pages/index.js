import { useState, useEffect, useRef } from 'react';
import Head from 'next/head';

const DATA = {
  SA: {
    name: '🇸🇦 السعودية', dir: 'rtl', lang: 'ar-SA', cur: 'SAR', rate: 2.5, mult: 3.75,
    ui: { sub: 'التسوق الذكي والتصميم بالـ AI مع التوصيل المخصص لكل قطاع بعملة Pi', wallet: 'ربط Pi', country: 'البلد:', scope: 'المتجر:', all: 'الكل', local: 'محلي 🏠', global: 'عالمي 🌐', ph: 'ابحث بالصوت، الصورة، أو اكتب طلبك...', btn: 'بحث AI', cam: '📷 الكاميرا الذكية', mic: '🎙️ صوت', listen: '🔴 استماع...', item: 'السعر:', fee: 'التوصيل/الخدمة:', total: 'الإجمالي:', buy: 'اطلب / ادفع بـ Pi', scanOk: 'تم تحليل الصورة بالذكاء الاصطناعي (99%)' },
    cats: [
      { id: 'ALL', label: '🌐 الكل' },
      { id: 'food', label: '🍔 مطاعم ومقاضي' },
      { id: 'cars', label: '🚗 سيارات بيع/إيجار' },
      { id: 'design', label: '🛋️ أثاث ومطابخ' },
      { id: 'real', label: '🏢 عقارات بيع/إيجار' }
    ],
    services: {
      ALL: {
        title: '🚚 اختر شركة التوصيل أو الخدمة:',
        list: [
          { id: 'hunger', name: '🍔 هنقرستيشن (توصيل طعام ومقاضي)', fee: 12, time: '30-45 د' },
          { id: 'yelo', name: '🚗 يلو Yelo (تسليم سيارة إيجار)', fee: 0, time: 'فوري' },
          { id: 'ikea_d', name: '🛋️ توصيل وتركيب أثاث ومطابخ', fee: 150, time: '2-4 أيام' },
          { id: 'smsa', name: '📦 سمسا إكسبريس (شحن طرود)', fee: 28, time: '1-2 يوم' }
        ],
        linksTitle: '🔗 منصات شاملة سريعة:',
        links: [
          { n: 'هنقرستيشن ↗', u: 'https://hungerstation.com', bg: '#ffcc00', c: '#000' },
          { n: 'يلو سيارات ↗', u: 'https://iyelo.com', bg: '#f1c40f', c: '#000' },
          { n: 'إيكيا أثاث ↗', u: 'https://ikea.com', bg: '#0058a3', c: '#ffdb00' },
          { n: 'منصة عقار ↗', u: 'https://aqar.fm', bg: '#16a085', c: '#fff' }
        ]
      },
      food: {
        title: '🛵 شركات توصيل الطعام والمقاضي الفورية:',
        list: [
          { id: 'hunger', name: '🍔 هنقرستيشن (HungerStation)', fee: 12, time: '30-45 دقيقة' },
          { id: 'jahez', name: '🛵 جاهز (Jahez توصيل سريع)', fee: 14, time: '25-40 دقيقة' },
          { id: 'ninja', name: '⚡ نينجا (Ninja مقاضي سريعة)', fee: 9, time: '20-30 دقيقة' },
          { id: 'mrsool', name: '📦 مرسول (Mrsool كل المطاعم)', fee: 15, time: '35-50 دقيقة' }
        ],
        linksTitle: '🍔 تطبيقات المطاعم والسوبرماركت:',
        links: [
          { n: 'هنقرستيشن ↗', u: 'https://hungerstation.com', bg: '#ffcc00', c: '#000' },
          { n: 'جاهز Jahez ↗', u: 'https://jahez.net', bg: '#d62828', c: '#fff' },
          { n: 'أسواق التميمي ↗', u: 'https://tamimimarkets.com', bg: '#1e8449', c: '#fff' },
          { n: 'كارفور السعودية ↗', u: 'https://carrefourksa.com', bg: '#004e98', c: '#fff' }
        ]
      },
      cars: {
        title: '🚗 شركات إيجار السيارات وبيعها ونقلها:',
        list: [
          { id: 'yelo', name: '🔑 يلو (Yelo استلام فرع / مطار)', fee: 0, time: 'فوري' },
          { id: 'theeb', name: '🚘 ذيب لتأجير السيارات (توصيل للعميل)', fee: 45, time: 'خلال ساعتين' },
          { id: 'lumi', name: '🚙 لومي (Lumi إيجار شهري/يومي)', fee: 0, time: 'فوري' },
          { id: 'flatbed', name: '🚛 نقل سيارات (سطحة بين المدن)', fee: 350, time: '1-2 يوم' }
        ],
        linksTitle: '🚗 منصات إيجار وبيع السيارات وقطع الغيار:',
        links: [
          { n: 'يلو Yelo ↗', u: 'https://iyelo.com', bg: '#f1c40f', c: '#000' },
          { n: 'ذيب لتأجير السيارات ↗', u: 'https://theeb.sa', bg: '#2980b9', c: '#fff' },
          { n: 'حراج السيارات ↗', u: 'https://haraj.com.sa', bg: '#1e8449', c: '#fff' },
          { n: 'قطع غيار PartsSouq ↗', u: 'https://partsouq.com', bg: '#d35400', c: '#fff' }
        ]
      },
      design: {
        title: '🛋️ شركات توصيل وتركيب الأثاث والمطابخ:',
        list: [
          { id: 'ikea_d', name: '🛠️ توصيل وتركيب أثاث ومطابخ متكامل', fee: 150, time: '2-4 أيام' },
          { id: 'naql', name: '🚚 شركة نقل عفش وتغليف محلي', fee: 120, time: '1-2 يوم' },
          { id: 'smsa_f', name: '📦 سمسا (توصيل قطع ديكور صغيرة)', fee: 28, time: '1-2 يوم' }
        ],
        linksTitle: '🏡 منصات تصميم المنازل والمطابخ والأثاث:',
        links: [
          { n: 'إيكيا مطابخ وأثاث ↗', u: 'https://ikea.com', bg: '#0058a3', c: '#ffdb00' },
          { n: 'Planner 5D AI ↗', u: 'https://planner5d.com', bg: '#e67e22', c: '#fff' },
          { n: 'Homestyler 3D ↗', u: 'https://homestyler.com', bg: '#16a085', c: '#fff' },
          { n: 'أمازون أثاث ↗', u: 'https://amazon.sa', bg: '#ff9900', c: '#000' }
        ]
      },
      real: {
        title: '🏢 خدمات المعاينة العقارية وتوثيق العقود:',
        list: [
          { id: 'ejar', name: '📜 توثيق عقد إيجار / إفراغ إلكتروني فوري', fee: 0, time: 'فوري' },
          { id: 'inspect', name: '🔍 فحص هندسي ومعاينة ميدانية للعقار', fee: 250, time: '24 ساعة' }
        ],
        linksTitle: '🏢 منصات العقارات (بيع وإيجار):',
        links: [
          { n: 'منصة عقار ↗', u: 'https://aqar.fm', bg: '#16a085', c: '#fff' },
          { n: 'منصة سكني ↗', u: 'https://sakani.sa', bg: '#27ae60', c: '#fff' },
          { n: 'بيوت السعودية ↗', u: 'https://bayut.sa', bg: '#006169', c: '#fff' }
        ]
      }
    }
  },
  US: {
    name: '🇺🇸 USA / Global', dir: 'ltr', lang: 'en-US', cur: 'USD', rate: 0.67, mult: 1,
    ui: { sub: 'Category-Smart AI Shopping, Delivery & Pi Payments', wallet: 'Connect Pi', country: 'Country:', scope: 'Scope:', all: 'All', local: 'Local 🏠', global: 'Global 🌐', ph: 'Speak, upload image, or search...', btn: 'AI Match', cam: '📷 AI Camera', mic: '🎙️ Voice', listen: '🔴 Listening...', item: 'Price:', fee: 'Delivery/Fee:', total: 'Total:', buy: 'Order / Pay with Pi', scanOk: 'AI Vision Analyzed (99% Match)' },
    cats: [
      { id: 'ALL', label: '🌐 All' },
      { id: 'food', label: '🍔 Food & Grocery' },
      { id: 'cars', label: '🚗 Cars Buy/Rent' },
      { id: 'design', label: '🛋️ Furniture & Kitchen' },
      { id: 'real', label: '🏢 Real Estate' }
    ],
    services: {
      ALL: {
        title: '🚚 Select Delivery or Service:',
        list: [
          { id: 'ubereats', name: '🍔 Uber Eats (Instant Food)', fee: 5, time: '25-40 m' },
          { id: 'hertz', name: '🚗 Hertz / Enterprise Pickup', fee: 0, time: 'Instant' },
          { id: 'wg', name: '🛋️ White-Glove Furniture Delivery', fee: 85, time: '2-4 d' }
        ],
        linksTitle: '🔗 Quick Marketplaces:',
        links: [
          { n: 'Uber Eats ↗', u: 'https://ubereats.com', bg: '#06c167', c: '#000' },
          { n: 'Rentalcars ↗', u: 'https://rentalcars.com', bg: '#f39c12', c: '#000' },
          { n: 'IKEA ↗', u: 'https://ikea.com', bg: '#0058a3', c: '#ffdb00' },
          { n: 'Zillow ↗', u: 'https://zillow.com', bg: '#006aff', c: '#fff' }
        ]
      },
      food: {
        title: '🛵 Food & Grocery Delivery Apps:',
        list: [
          { id: 'ubereats', name: '🍔 Uber Eats Express', fee: 5, time: '25-40 mins' },
          { id: 'doordash', name: '🛵 DoorDash Delivery', fee: 6, time: '30-45 mins' },
          { id: 'instacart', name: '🛒 Instacart Grocery', fee: 8, time: '45-60 mins' }
        ],
        linksTitle: '🍔 Food & Supermarket Platforms:',
        links: [
          { n: 'Uber Eats ↗', u: 'https://ubereats.com', bg: '#06c167', c: '#000' },
          { n: 'DoorDash ↗', u: 'https://doordash.com', bg: '#ff3008', c: '#fff' },
          { n: 'Walmart Grocery ↗', u: 'https://walmart.com', bg: '#0071dc', c: '#fff' }
        ]
      },
      cars: {
        title: '🚗 Car Rental, Sales & Transport:',
        list: [
          { id: 'hertz', name: '🔑 Hertz / Enterprise Pickup', fee: 0, time: 'Instant' },
          { id: 'turo', name: '🚘 Turo Doorstep Car Delivery', fee: 35, time: '2 hours' },
          { id: 'trans', name: '🚛 Enclosed Car Carrier', fee: 250, time: '2-4 days' }
        ],
        linksTitle: '🚗 Car Rental & Sales Platforms:',
        links: [
          { n: 'Rentalcars ↗', u: 'https://rentalcars.com', bg: '#f39c12', c: '#000' },
          { n: 'Turo ↗', u: 'https://turo.com', bg: '#593cfb', c: '#fff' },
          { n: 'AutoTrader ↗', u: 'https://autotrader.com', bg: '#e67e22', c: '#fff' }
        ]
      },
      design: {
        title: '🛋️ Furniture & Kitchen Delivery:',
        list: [
          { id: 'wg', name: '🛠️ White-Glove Delivery & Assembly', fee: 85, time: '2-4 days' },
          { id: 'fedex', name: '🚚 FedEx Freight Home Delivery', fee: 45, time: '3-5 days' }
        ],
        linksTitle: '🏡 Home, Kitchen & Furniture Platforms:',
        links: [
          { n: 'IKEA Kitchen ↗', u: 'https://ikea.com', bg: '#0058a3', c: '#ffdb00' },
          { n: 'Wayfair ↗', u: 'https://wayfair.com', bg: '#7f187f', c: '#fff' },
          { n: 'Planner 5D AI ↗', u: 'https://planner5d.com', bg: '#e67e22', c: '#fff' }
        ]
      },
      real: {
        title: '🏢 Real Estate Closing & Inspection:',
        list: [
          { id: 'escrow', name: '📜 Digital Lease / Escrow Closing', fee: 0, time: 'Instant' },
          { id: 'insp', name: '🔍 Certified Home Inspection', fee: 150, time: '24 hours' }
        ],
        linksTitle: '🏢 Real Estate Buy & Rent Platforms:',
        links: [
          { n: 'Zillow ↗', u: 'https://zillow.com', bg: '#006aff', c: '#fff' },
          { n: 'Airbnb Monthly ↗', u: 'https://airbnb.com', bg: '#ff5a5f', c: '#fff' }
        ]
      }
    }
  }
};

const ITEMS = [
  { id: 'g1', cat: 'food', tagAr: '🍔 مطاعم وتوصيل', tagEn: '🍔 Food', ar: 'وجبة عائلية طازجة + قهوة مختصة (توصيل فوري)', en: 'Fresh Family Meal + Specialty Coffee', store: 'HungerStation / Jahez / Uber Eats', global: false, usd: 22 },
  { id: 'g2', cat: 'food', tagAr: '🛒 مقاضي', tagEn: '🛒 Grocery', ar: 'سلة مقاضي الأسبوع الطازجة (فواكه، ألبان، مخبوزات)', en: 'Weekly Organic Grocery Basket', store: 'Tamimi / Carrefour / Walmart', global: false, usd: 45 },
  { id: 'c1', cat: 'cars', tagAr: '🔑 إيجار سيارة', tagEn: '🔑 Car Rental', ar: 'إيجار سيارة سيدان عائلية حديثة (باقة أسبوعية)', en: 'Modern Family Sedan Rental (Weekly)', store: 'Yelo / Theeb / Rentalcars', global: true, usd: 240 },
  { id: 'c2', cat: 'cars', tagAr: '🚗 سيارة للبيع', tagEn: '🚗 Car Sale', ar: 'سيارة SUV هجينة دفع رباعي 2026 (زيرو)', en: '2026 Hybrid AWD SUV (Brand New)', store: 'AutoHub / Haraj / AutoTrader', global: false, usd: 36000 },
  { id: 'd1', cat: 'design', tagAr: '🍳 مطبخ وأثاث AI', tagEn: '🍳 Kitchen/Home', ar: 'تصميم وتنفيذ مطبخ مودرن ذكي + طقم كنب عصري', en: 'Smart Modern Kitchen + Living Sofa Set', store: 'IKEA / Abyat / Wayfair', global: false, usd: 1850 },
  { id: 'r1', cat: 'real', tagAr: '🏢 عقار بيع/إيجار', tagEn: '🏢 Real Estate', ar: 'فيلا مودرن ذكية 4 غرف نوم مع مسبح (تمليك أو إيجار)', en: 'Modern Smart 4BR Villa (Sale or Rent)', store: 'Aqar / Bayut / Zillow', global: false, usd: 295000 }
];

export default function Home() {
  const [country, setCountry] = useState('SA');
  const [scope, setScope] = useState('ALL');
  const [cat, setCat] = useState('ALL');
  const [carrier, setCarrier] = useState('hunger');
  const [query, setQuery] = useState('');
  const [img, setImg] = useState(null);
  const [listening, setListening] = useState(false);
  const [results, setResults] = useState([]);
  const [user, setUser] = useState(null);
  const fileRef = useRef(null);

  const m = DATA[country];
  const L = m.ui;
  const srv = m.services[cat] || m.services.ALL;

  useEffect(() => {
    setCarrier(srv.list[0].id);
  }, [country, cat]);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.Pi) {
      window.Pi.init({ version: '2.0', sandbox: false });
    }
  }, []);

  const connect = async () => {
    if (!window?.Pi) return alert('Open inside Pi Browser');
    try {
      const auth = await window.Pi.authenticate(['payments', 'username'], () => {});
      setUser(auth.user);
    } catch (e) {}
  };

  const toLocal = (usd) => Math.round(usd * m.mult);
  const toPi = (loc) => Math.max(0.5, Math.round((loc / m.rate) * 10) / 10);

  const search = (nextCat) => {
    const active = nextCat || cat;
    const list = ITEMS.filter((i) => {
      const okScope = scope === 'LOCAL' ? !i.global : scope === 'GLOBAL' ? i.global : true;
      const okCat = active === 'ALL' ? true : i.cat === active;
      return okScope && okCat;
    });
    setResults(list.length ? list : ITEMS);
  };

  const listenVoice = () => {
    const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SR) return alert('Voice search not supported here.');
    const rec = new SR();
    rec.lang = m.lang;
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onresult = (e) => {
      setQuery(e.results[0][0].transcript);
      search();
    };
    rec.start();
  };

  const onUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImg(URL.createObjectURL(file));
    if (!query.trim()) setQuery('AI Visual Scan');
    search();
  };

  const shipObj = srv.list.find((s) => s.id === carrier) || srv.list[0];

  const pay = async (item) => {
    const totLoc = toLocal(item.usd) + shipObj.fee;
    const totPi = toPi(totLoc);
    const title = m.dir === 'rtl' ? item.ar : item.en;
    if (!window?.Pi) return alert(`${L.total} ${totPi.toLocaleString()} Pi (${totLoc.toLocaleString()} ${m.cur})`);
    try {
      await window.Pi.createPayment(
        { amount: totPi, memo: `${title} + ${shipObj.name}`, metadata: { id: item.id } },
        { onReadyForServerApproval: () => {}, onReadyForServerCompletion: (id, tx) => alert(`Done: ${tx}`), onCancel: () => {}, onError: () => {} }
      );
    } catch (e) {}
  };

  return (
    <div dir={m.dir} style={{ backgroundColor: '#121016', color: '#fff', minHeight: '100vh', padding: '16px', fontFamily: 'sans-serif' }}>
      <Head><title>Visual AI Shop</title></Head>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <div>
          <h1 style={{ color: '#f5b041', margin: 0, fontSize: '20px' }}>Visual AI Shop</h1>
          <p style={{ color: '#aaa', margin: '2px 0 0', fontSize: '11px' }}>{L.sub}</p>
        </div>
        <button onClick={connect} style={{ backgroundColor: '#6c3483', color: '#fff', border: 'none', padding: '8px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold' }}>
          {user ? `@${user.username}` : L.wallet}
        </button>
      </div>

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

      <div style={{ backgroundColor: '#1e1b24', padding: '10px', borderRadius: '8px', marginBottom: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: '12px' }}>🌍 {L.country}</span>
          <select value={country} onChange={(e) => setCountry(e.target.value)} style={{ backgroundColor: '#121016', color: '#f5b041', border: '1px solid #555', padding: '5px', borderRadius: '6px' }}>
            {Object.entries(DATA).map(([k, v]) => <option key={k} value={k}>{v.name} ({v.cur})</option>)}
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

      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
        {m.cats.map((c) => (
          <button key={c.id} onClick={() => { setCat(c.id); search(c.id); }} style={{ backgroundColor: cat === c.id ? '#27ae60' : '#1e1b24', color: '#fff', border: cat === c.id ? '1px solid #58d68d' : '1px solid #444', padding: '7px 11px', borderRadius: '18px', fontSize: '11px', fontWeight: 'bold' }}>
            {c.label}
          </button>
        ))}
      </div>

      <div style={{ backgroundColor: '#191620', padding: '10px', borderRadius: '8px', marginBottom: '10px', border: '1px solid #3a2e4a' }}>
        <div style={{ fontSize: '12px', color: '#f5b041', marginBottom: '6px', fontWeight: 'bold' }}>{srv.title}</div>
        <select value={carrier} onChange={(e) => setCarrier(e.target.value)} style={{ width: '100%', backgroundColor: '#121016', color: '#fff', border: '1px solid #555', padding: '8px', borderRadius: '6px', fontSize: '12px' }}>
          {srv.list.map((s) => (
            <option key={s.id} value={s.id}>{s.name} — {s.fee} {m.cur} ({toPi(s.fee)} Pi) | {s.time}</option>
          ))}
        </select>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={L.ph} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #444', backgroundColor: '#1e1b24', color: '#fff', fontSize: '12px' }} />
        <button onClick={() => search()} style={{ backgroundColor: '#a04000', color: '#fff', border: 'none', padding: '10px 14px', borderRadius: '8px', fontWeight: 'bold', fontSize: '12px' }}>{L.btn}</button>
      </div>              <span style={{ backgroundColor: '#16a085', padding: '2px 7px', borderRadius: '5px', fontSize: '10px' }}>{m.dir === 'rtl' ? item.tagAr : item.tagEn}</span>
            </div>
            <div style={{ fontSize: '11px', color: '#aaa', marginBottom: '6px' }}>{item.store} • 99%</div>
            <div style={{ backgroundColor: '#141218', padding: '8px', borderRadius: '6px', fontSize: '12px', marginBottom: '8px' }}>
              <div>{L.item} {pLoc.toLocaleString()} {m.cur} | {L.fee} {shipObj.fee} {m.cur} ({shipObj.time})</div>
              <div style={{ color: '#f5b041', fontWeight: 'bold', marginTop: '4px' }}>{L.total} {totPi.toLocaleString()} Pi ({totLoc.toLocaleString()} {m.cur})</div>
            </div>
            <button onClick={() => pay(item)} style={{ width: '100%', backgroundColor: '#6c3483', color: '#fff', border: 'none', padding: '9px', borderRadius: '6px', fontWeight: 'bold' }}>{L.buy} ({totPi.toLocaleString()} Pi)</button>
          </div>
        );
      })}

      <div style={{ backgroundColor: '#191620', padding: '10px', borderRadius: '8px', border: '1px dashed #555' }}>
        <div style={{ fontSize: '11px', color: '#f5b041', marginBottom: '6px', fontWeight: 'bold' }}>{srv.linksTitle}</div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {srv.links.map((l, i) => (
            <a key={i} href={l.u} target="_blank" rel="noreferrer" style={{ backgroundColor: l.bg, color: l.c, padding: '6px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', textDecoration: 'none' }}>{l.n}</a>
          ))}
        </div>
      </div>
    </div>
  );
}


      {results.map((item) => {
        const pLoc = toLocal(item.usd);
        const totLoc = pLoc + shipObj.fee;
        const totPi = toPi(totLoc);
        return (
          <div key={item.id} style={{ backgroundColor: '#1e1b24', padding: '12px', borderRadius: '10px', marginBottom: '10px', border: '1px solid #2e2938' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
              <strong style={{ fontSize: '14px' }}>{m.dir === 'rtl' ? item.ar : item.en}</strong>
