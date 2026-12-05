export type Language = 'en' | 'ar';
export type MenuCategory = 'all' | 'breakfast' | 'mains' | 'drinks';
export type SeatingZoneId = 'terrace' | 'pergola' | 'hall' | 'lounge';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategory, 'all'>;
  price: number;
  image: string;
  imageClassName?: string;
  title: LocalizedText;
  description: LocalizedText;
  alt: LocalizedText;
}

export interface SpaceItem {
  id: SeatingZoneId;
  image: string;
  imageClassName?: string;
  title: LocalizedText;
  tag: LocalizedText;
  description: LocalizedText;
  cta: LocalizedText;
  alt: LocalizedText;
}

export interface DeliveryArea {
  id: string;
  label: LocalizedText;
  etaMinutes: string;
  fee: number;
}

export interface GuestTimeSlot {
  id: string;
  guests: number;
  time: string;
  label: LocalizedText;
}

const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');

export function withBasePath(path: string): string {
  if (!path.startsWith('/')) return path;
  return `${BASE_PATH}${path}`;
}

export const HERO_IMAGES = {
  main: withBasePath('/images/hero_olive_terrace_1796466966215.jpg'),
  valet: withBasePath('/images/space_emerald_lounge_1796466968877.jpg'),
  delivery: withBasePath('/images/menu_specialty_coffee_1796466970382.jpg'),
  matchBanner: withBasePath('/images/match_glass_pergola_1796466972668.jpg'),
} as const;

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'breakfast',
    category: 'breakfast',
    price: 14.5,
    image: withBasePath('/images/menu_levantine_breakfast_1796466967648.jpg'),
    title: {
      en: 'Oak Levantine Breakfast',
      ar: 'فطور ذا أوك الشامي',
    },
    description: {
      en: "Foul medames, hummus, labneh balls, galayet bandora, omelette, and half-and-half za'atar & cheese manousheh.",
      ar: 'فول مدمس، حمص، كرات لبنة، قلاية بندورة، أومليت، ومنقوشة زعتر وجبنة على الحطب.',
    },
    alt: {
      en: 'The Oak Levantine Breakfast Spread',
      ar: 'مائدة فطور ذا أوك الشامي',
    },
  },
  {
    id: 'claypot',
    category: 'mains',
    price: 11.0,
    image: withBasePath('/images/menu_claypot_kibbeh_1796466968609.jpg'),
    imageClassName: 'w-full h-full object-cover object-left-top',
    title: {
      en: 'Claypot Chicken & Kibbeh',
      ar: 'فخارة الدجاج والكبة',
    },
    description: {
      en: 'Slow-simmered claypot chicken served with toasted almond basmati rice, crispy kibbeh, and pomegranate warak enab.',
      ar: 'دجاج مطهو بالفخار مع أرز بسمتي باللوز المحمص، كبة مقلية، وورق عنب بالرمان.',
    },
    alt: {
      en: 'Claypot Chicken and Almond Rice',
      ar: 'فخارة الدجاج مع أرز باللوز',
    },
  },
  {
    id: 'chicken',
    category: 'mains',
    price: 9.5,
    image: withBasePath('/images/menu_claypot_kibbeh_1796466968609.jpg'),
    imageClassName: 'w-full h-full object-cover object-center scale-110',
    title: {
      en: 'Herb-Grilled Chicken Plate',
      ar: 'صدر دجاج مشوي بالأعشاب',
    },
    description: {
      en: 'Char-grilled chicken breast glazed in creamy herb sauce with cheddar mashed potatoes, roasted corn, and greens.',
      ar: 'دجاج مشوي بصوص الأعشاب الكريمي مع بطاطا مهروسة بالجبنة وذرة مشوية وخضار.',
    },
    alt: {
      en: 'Herb-Grilled Chicken Plate',
      ar: 'طبق صدر الدجاج المشوي بالأعشاب',
    },
  },
  {
    id: 'halloumi',
    category: 'mains',
    price: 6.75,
    image: withBasePath('/images/menu_claypot_kibbeh_1796466968609.jpg'),
    imageClassName: 'w-full h-full object-cover object-right-bottom scale-125 origin-bottom-right',
    title: {
      en: 'Grilled Halloumi Salad',
      ar: 'سلطة الحلوم المشوي',
    },
    description: {
      en: 'Seared halloumi strips over crisp arugula, red radish, cherry tomatoes, and pomegranate-olive dressing.',
      ar: 'شرائح حلوم مشوية فوق جرجير طازج، فجل أحمر، طماطم كرزية، وصلصة دبس الرمان.',
    },
    alt: {
      en: 'Grilled Halloumi and Radish Salad',
      ar: 'سلطة الحلوم المشوي مع الفجل',
    },
  },
  {
    id: 'coffee',
    category: 'drinks',
    price: 3.25,
    image: withBasePath('/images/menu_specialty_coffee_1796466970382.jpg'),
    imageClassName: 'w-full h-full object-cover object-left-bottom',
    title: {
      en: 'Specialty & Turkish Coffee',
      ar: 'قهوة مختصة وقهوة تركية',
    },
    description: {
      en: 'Single-origin espresso, silky flat white, or traditional cardamom-roasted Turkish coffee brewed fresh.',
      ar: 'إسبريسو مختص، فلات وايت، أو قهوة تركية محمصة بالهيل تُحضّر طازجة.',
    },
    alt: {
      en: 'Specialty Latte and Turkish Coffee',
      ar: 'قهوة مختصة وقهوة تركية بالهيل',
    },
  },
  {
    id: 'tea',
    category: 'drinks',
    price: 8.0,
    image: withBasePath('/images/menu_specialty_coffee_1796466970382.jpg'),
    imageClassName: 'w-full h-full object-cover object-right scale-125 origin-right',
    title: {
      en: 'Oak Mint Tea & Terrace',
      ar: 'إبريق شاي بالنعناع وجلسة التراس',
    },
    description: {
      en: 'Aromatic French-press mint tea paired with your choice of classic pastry or evening terrace service.',
      ar: 'شاي بالنعناع الطازج مع اختيارك من الحلويات أو خدمة التراس المسائية.',
    },
    alt: {
      en: 'French Press Mint Tea and Evening Terrace',
      ar: 'شاي بالنعناع في التراس المسائي',
    },
  },
];

export const SPACES: SpaceItem[] = [
  {
    id: 'terrace',
    image: withBasePath('/images/hero_olive_terrace_1796466966215.jpg'),
    imageClassName: 'w-full h-full object-cover object-center',
    title: {
      en: 'Olive Tree Terrace',
      ar: 'تراس شجرة الزيتون',
    },
    tag: {
      en: 'Shisha & Breeze',
      ar: 'أرجيلة وهواء طلق',
    },
    description: {
      en: 'Open-air limestone patio beneath fairy-lit olive trees with Abdali skyline views.',
      ar: 'تراس حجري خارجي بإضاءة دافئة وإطلالة على أبراج العبدلي.',
    },
    cta: {
      en: 'Reserve Terrace',
      ar: 'احجز في التراس',
    },
    alt: {
      en: 'Outdoor Olive Tree Terrace',
      ar: 'تراس شجرة الزيتون الخارجي',
    },
  },
  {
    id: 'hall',
    image: withBasePath('/images/space_emerald_lounge_1796466968877.jpg'),
    imageClassName: 'w-full h-full object-cover object-top',
    title: {
      en: 'Chandelier Hall',
      ar: 'صالة الثريا الرئيسية',
    },
    tag: {
      en: 'Family & Dining',
      ar: 'عائلات وغداء',
    },
    description: {
      en: 'Bright marble-floored dining room with tailored seating for lunches and celebrations.',
      ar: 'صالة داخلية أنيقة بأرضيات رخامية وجلسات مريحة للغداء والمناسبات.',
    },
    cta: {
      en: 'Reserve Dining Hall',
      ar: 'احجز في الصالة',
    },
    alt: {
      en: 'Chandelier Dining Hall',
      ar: 'صالة الثريا الرئيسية للطعام',
    },
  },
  {
    id: 'lounge',
    image: withBasePath('/images/space_emerald_lounge_1796466968877.jpg'),
    imageClassName: 'w-full h-full object-cover object-right-bottom scale-125 origin-right',
    title: {
      en: 'Emerald Oak Lounge',
      ar: 'لاونج السنديان الأخضر',
    },
    tag: {
      en: 'VIP & Meetings',
      ar: 'كبار الشخصيات',
    },
    description: {
      en: 'Walnut wood-paneled salon with tufted emerald leather sofas and a marble fireplace.',
      ar: 'صالون كلاسيكي بخشب الجوز الفاخر وأرائك جلدية خضراء ومدفأة رخامية.',
    },
    cta: {
      en: 'Reserve VIP Lounge',
      ar: 'احجز في اللاونج',
    },
    alt: {
      en: 'Emerald Oak Lounge',
      ar: 'لاونج السنديان الأخضر الفاخر',
    },
  },
];

export const SEATING_ZONES: { id: SeatingZoneId; label: LocalizedText }[] = [
  {
    id: 'terrace',
    label: { en: 'Olive Tree Terrace', ar: 'تراس شجرة الزيتون' },
  },
  {
    id: 'pergola',
    label: { en: 'Glass Pergola (Matches)', ar: 'التراس الزجاجي (المباريات)' },
  },
  {
    id: 'hall',
    label: { en: 'Chandelier Hall', ar: 'صالة الثريا الرئيسية' },
  },
  {
    id: 'lounge',
    label: { en: 'Emerald Oak Lounge', ar: 'لاونج السنديان الأخضر' },
  },
];

export const GUEST_TIME_SLOTS: GuestTimeSlot[] = [
  {
    id: '2-20:00',
    guests: 2,
    time: '8:00 PM',
    label: { en: '2 Guests · 8:00 PM', ar: 'شخصان · 8:00 مساءً' },
  },
  {
    id: '4-20:30',
    guests: 4,
    time: '8:30 PM',
    label: { en: '4 Guests · 8:30 PM', ar: '4 أشخاص · 8:30 مساءً' },
  },
  {
    id: '6-21:00',
    guests: 6,
    time: '9:00 PM',
    label: { en: '6 Guests · 9:00 PM', ar: '6 أشخاص · 9:00 مساءً' },
  },
  {
    id: '2-10:00',
    guests: 2,
    time: '10:00 AM',
    label: { en: '2 Guests · 10:00 AM', ar: 'شخصان · 10:00 صباحاً' },
  },
];

export const DELIVERY_AREAS: DeliveryArea[] = [
  {
    id: 'abdali',
    label: {
      en: 'Abdali & Boulevard (20–30 min)',
      ar: 'العبدلي والبوليفارد (20–30 دقيقة)',
    },
    etaMinutes: '20–30 min',
    fee: 1.5,
  },
  {
    id: 'shmeisani',
    label: {
      en: 'Shmeisani (25–35 min)',
      ar: 'الشميساني (25–35 دقيقة)',
    },
    etaMinutes: '25–35 min',
    fee: 2.0,
  },
  {
    id: 'jabal-amman',
    label: {
      en: 'Jabal Amman & Rainbow St (30–40 min)',
      ar: 'جبل عمّان وشارع الرينبو (30–40 دقيقة)',
    },
    etaMinutes: '30–40 min',
    fee: 2.0,
  },
  {
    id: 'abdoun',
    label: {
      en: 'Abdoun & Sweifieh (35–45 min)',
      ar: 'عبدون والصويفية (35–45 دقيقة)',
    },
    etaMinutes: '35–45 min',
    fee: 2.5,
  },
];

export const DICTIONARY = {
  en: {
    brandName: 'The Oak Cafe',
    brandFull: 'The Oak Cafe & Lounge',
    brandSub: 'Lounge & Terrace · Abdali',
    brandSubMobile: 'Abdali · Amman',
    navMenu: 'Menu',
    navSpaces: 'Spaces',
    navMatches: 'Live Matches',
    navVisit: 'Visit Us',
    bagLabel: 'Order',
    bookCta: 'Book a Table',
    langSwitch: 'العربية',
    heroBadge: 'Abdali, Amman · Open 8:00 AM – 2:00 AM',
    heroTitle: "Amman's All-Day Table & Evening Olive Terrace",
    heroSubtitle:
      'Start with wood-fired manousheh and Levantine breakfast, dine indoors beneath crystal chandeliers, or unwind with specialty coffee, shisha, and live matches under the olive trees.',
    tabBook: 'Reserve a Table',
    tabOrder: 'Order Delivery',
    labelZone: 'Seating Zone',
    labelGuests: 'Guests & Time',
    labelArea: 'Delivery Area in Amman',
    btnConfirmTable: 'Confirm Table',
    btnConfirming: 'Confirming...',
    btnStartOrder: 'Browse Menu',
    highlight1Title: 'Valet & Terrace',
    highlight1Sub: 'Abdali Plaza entrance',
    highlight2Title: 'Express Delivery',
    highlight2Sub: 'Hot to your door in 30m',
    menuTitle: 'Signature Menu & Quick Order',
    menuSub: 'Prepared fresh to order for dine-in or fast delivery across Amman.',
    catAll: 'All',
    catBreakfast: 'Breakfast',
    catMains: 'Mains & Salads',
    catDrinks: 'Coffee & Shisha',
    btnAddOrder: 'Add to Order',
    inBagSuffix: 'in bag',
    spacesTitle: 'Choose Your Atmosphere',
    spacesSub:
      "Whether it's a sunny breakfast, a business lunch, or a late-night shisha gathering, pick the setting that fits your evening.",
    matchTag: 'Glass Pergola · Live Sports & Shisha',
    matchTitle: 'Match Night Under the Retractable Glass Roof',
    matchDesc:
      'Reserve front-row screens in our climate-controlled glass pergola with group mezze platters and signature shisha service.',
    matchCta: 'Book Match Table',
    matchPrice: 'Group Platter + 2 Shisha · 25.00 JOD',
    footerAddr: 'Abdali Plaza, near Amman Rotana · Amman, Jordan',
    footerHoursTitle: 'Opening Hours',
    footerHours: 'Daily: 8:00 AM – 2:00 AM · Breakfast served until 1:00 PM',
    footerContactTitle: 'Direct Orders & Reservations',
    drawerTitle: 'Your Order Bag',
    drawerEmpty: 'Your bag is empty. Add a dish from the menu to start your order.',
    drawerSubtotal: 'Subtotal',
    drawerDeliveryFee: 'Delivery Fee',
    drawerTotal: 'Total',
    drawerCheckout: 'Place Delivery Order',
    drawerPlacing: 'Placing Order...',
    drawerDeliveryLabel: 'Delivering to',
    drawerClear: 'Clear bag',
    drawerConfirmedTitle: 'Order Confirmed',
    drawerConfirmedPrefix: 'Order',
    drawerConfirmedSub: 'Freshly prepared at The Oak Abdali. Estimated arrival:',
    drawerNewOrder: 'Start Another Order',
    barTotalLabel: 'Order Total',
    bookingConfirmedPrefix: 'Table confirmed',
    bookingHoldSuffix: "We'll hold your spot at The Oak Abdali.",
    currency: 'JOD',
  },
  ar: {
    brandName: 'ذا أوك كافيه',
    brandFull: 'ذا أوك كافيه ولاونج',
    brandSub: 'لاونج وتراس · العبدلي',
    brandSubMobile: 'العبدلي · عمّان',
    navMenu: 'القائمة',
    navSpaces: 'الأقسام',
    navMatches: 'المباريات المباشرة',
    navVisit: 'موقعنا',
    bagLabel: 'الطلب',
    bookCta: 'احجز طاولة',
    langSwitch: 'English',
    heroBadge: 'العبدلي، عمّان · مفتوح 8:00 صباحاً – 2:00 فجراً',
    heroTitle: 'مائدة عمّان طوال اليوم وتراس السهرات',
    heroSubtitle:
      'ابدأ صباحك بالمناقيش على الحطب والفطور الشامي، أو استمتع بالغداء في الصالة، واختم يومك بالقهوة المختصة والأرجيلة ومشاهدة المباريات تحت شجر الزيتون.',
    tabBook: 'حجز طاولة',
    tabOrder: 'طلب توصيل',
    labelZone: 'اختر الجلسة',
    labelGuests: 'الأشخاص والوقت',
    labelArea: 'منطقة التوصيل في عمّان',
    btnConfirmTable: 'تأكيد الحجز',
    btnConfirming: 'جاري التأكيد...',
    btnStartOrder: 'تصفح القائمة',
    highlight1Title: 'تراس وخدمة صف',
    highlight1Sub: 'مدخل العبدلي بلازا',
    highlight2Title: 'توصيل سريع',
    highlight2Sub: 'يصل ساخناً خلال 30 دقيقة',
    menuTitle: 'الأطباق الأكثر مبيعاً والطلب السريع',
    menuSub: 'يُحضّر طازجاً عند الطلب للجلسات الداخلية أو التوصيل السريع في عمّان.',
    catAll: 'الكل',
    catBreakfast: 'الفطور',
    catMains: 'الأطباق والسلطات',
    catDrinks: 'القهوة والأرجيلة',
    btnAddOrder: 'أضف للطلب',
    inBagSuffix: 'في السلة',
    spacesTitle: 'اختر أجواءك المفضلة',
    spacesSub:
      'سواء لفطور صباحي هادئ، غداء عمل، أو سهرة أرجيلة ومباريات، اختر القسم المناسب لك.',
    matchTag: 'التراس الزجاجي · مباريات وأرجيلة',
    matchTitle: 'ليالي المباريات تحت السقف الزجاجي',
    matchDesc:
      'احجز طاولتك أمام الشاشات المباشرة في القسم الزجاجي المكيف مع ضيافة المقبلات والأرجيلة.',
    matchCta: 'احجز طاولة للمباراة',
    matchPrice: 'طبق مشترك + 2 أرجيلة · 25.00 د.أ',
    footerAddr: 'العبدلي بلازا، بجانب فندق روتانا · عمّان، الأردن',
    footerHoursTitle: 'ساعات العمل',
    footerHours: 'يومياً: 8:00 صباحاً – 2:00 فجراً · الفطور حتى 1:00 ظهراً',
    footerContactTitle: 'للطلبات والحجوزات المباشرة',
    drawerTitle: 'سلة طلباتك',
    drawerEmpty: 'سلتك فارغة حالياً. أضف طبقاً من القائمة للبدء.',
    drawerSubtotal: 'المجموع الفرعي',
    drawerDeliveryFee: 'رسوم التوصيل',
    drawerTotal: 'المجموع',
    drawerCheckout: 'تأكيد طلب التوصيل',
    drawerPlacing: 'جاري إرسال الطلب...',
    drawerDeliveryLabel: 'التوصيل إلى',
    drawerClear: 'تفريغ السلة',
    drawerConfirmedTitle: 'تم تأكيد طلبك',
    drawerConfirmedPrefix: 'رقم الطلب',
    drawerConfirmedSub: 'يُحضّر طلبك الآن في ذا أوك العبدلي. الوقت المتوقع للوصول:',
    drawerNewOrder: 'بدء طلب جديد',
    barTotalLabel: 'مجموع الطلب',
    bookingConfirmedPrefix: 'تم تأكيد الحجز',
    bookingHoldSuffix: 'طاولتك بانتظارك في ذا أوك العبدلي.',
    currency: 'د.أ',
  },
} as const;
