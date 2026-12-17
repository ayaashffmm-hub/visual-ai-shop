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
