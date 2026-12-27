import type { Localized } from '../i18n';
import type { CountryCode } from './emergency';

export type Difficulty = 'easy' | 'moderate' | 'hard';
export type LatLng = [lat: number, lng: number];

export interface RoutePoint {
  name: Localized;
  position: LatLng;
  /** Metres above sea level, rounded. */
  elevation: number;
}

export interface Trail {
  id: string;
  name: Localized;
  location: Localized;
  country: CountryCode;
  /** Round trip. */
  distanceKm: number;
  durationHours: number;
  elevationGainM: number;
  difficulty: Difficulty;
  featured: boolean;
  summary: Localized;
  season: Localized;
  /** The thing most likely to catch a hiker out here. */
  caution: Localized;
  waypoints: RoutePoint[];
  /** Simplified line for display only. Never navigate by it. */
  route: LatLng[];
}

/**
 * Sample data. Distances, times and climbs are rounded from public guides;
 * route lines are hand-simplified approximations, not surveyed GPS tracks.
 */
export const trails: Trail[] = [
  {
    id: 'hooker-valley',
    name: { en: 'Hooker Valley Track', ar: 'مسار وادي هوكر' },
    location: { en: 'Aoraki / Mount Cook, New Zealand', ar: 'أوراكي / جبل كوك، نيوزيلندا' },
    country: 'NZ',
    distanceKm: 10,
    durationHours: 3,
    elevationGainM: 120,
    difficulty: 'easy',
    featured: true,
    summary: {
      en: 'A gravel path over swing bridges to a glacier lake, with New Zealand’s highest mountain straight ahead.',
      ar: 'ممر حصوي يعبر جسورًا معلّقة إلى بحيرة جليدية، وأعلى جبال نيوزيلندا أمامك طوال الطريق.',
    },
    season: { en: 'Open all year; settled weather from November to March', ar: 'متاح طوال العام، والطقس أكثر استقرارًا من نوفمبر إلى مارس' },
    caution: {
      en: 'Wind and rain arrive fast in this valley, and the track sometimes closes for maintenance. Check Department of Conservation alerts on the day.',
      ar: 'تصل الرياح والأمطار بسرعة إلى هذا الوادي، وقد يُغلق المسار للصيانة. راجع تنبيهات إدارة المحافظة على البيئة في يوم الرحلة.',
    },
    waypoints: [
      { name: { en: 'White Horse Hill car park', ar: 'موقف وايت هورس هيل' }, position: [-43.7185, 170.0927], elevation: 760 },
      { name: { en: 'Mueller Lake lookout', ar: 'مطل بحيرة مولر' }, position: [-43.7098, 170.0965], elevation: 780 },
      { name: { en: 'Hooker Lake', ar: 'بحيرة هوكر' }, position: [-43.6852, 170.1035], elevation: 880 },
    ],
    route: [
      [-43.7185, 170.0927], [-43.7152, 170.0948], [-43.7125, 170.0951], [-43.7098, 170.0965],
      [-43.7071, 170.0989], [-43.7037, 170.1003], [-43.7001, 170.1031], [-43.6958, 170.1036],
      [-43.6921, 170.1052], [-43.6885, 170.1047], [-43.6852, 170.1035],
    ],
  },
  {
    id: 'toubkal',
    name: { en: 'Mount Toubkal Summit', ar: 'قمة جبل توبقال' },
    location: { en: 'Imlil, High Atlas, Morocco', ar: 'إمليل، الأطلس الكبير، المغرب' },
    country: 'MA',
    distanceKm: 30,
    durationHours: 14,
    elevationGainM: 2430,
    difficulty: 'hard',
    featured: true,
    summary: {
      en: 'Two days from the walnut groves of Imlil to the highest point in North Africa, sleeping at a mountain refuge.',
      ar: 'يومان من بساتين الجوز في إمليل إلى أعلى نقطة في شمال أفريقيا، مع المبيت في ملجأ جبلي.',
    },
    season: { en: 'May to October; winter needs ice axe and crampons', ar: 'من مايو إلى أكتوبر، ويتطلب الشتاء فأس جليد ومسامير للأحذية' },
    caution: {
      en: 'The summit is above 4,000 m, so altitude sickness is a real risk. A licensed local guide is reported to be mandatory; confirm before you travel.',
      ar: 'ترتفع القمة فوق 4000 متر، فداء المرتفعات خطر حقيقي. ويُذكر أن المرشد المحلي المرخّص إلزامي، فتأكد من ذلك قبل السفر.',
    },
    waypoints: [
      { name: { en: 'Imlil', ar: 'إمليل' }, position: [31.137, -7.9197], elevation: 1740 },
      { name: { en: 'Sidi Chamharouch', ar: 'سيدي شمهروش' }, position: [31.1003, -7.917], elevation: 2310 },
      { name: { en: 'Toubkal refuge', ar: 'ملجأ توبقال' }, position: [31.063, -7.938], elevation: 3207 },
      { name: { en: 'Summit', ar: 'القمة' }, position: [31.0597, -7.915], elevation: 4167 },
    ],
    route: [
      [31.137, -7.9197], [31.1318, -7.9189], [31.1262, -7.9216], [31.1175, -7.9182], [31.1089, -7.9148],
      [31.1003, -7.917], [31.0921, -7.9222], [31.0842, -7.9268], [31.0745, -7.9331], [31.063, -7.938],
      [31.0612, -7.9318], [31.0588, -7.9262], [31.0571, -7.9203], [31.0597, -7.915],
    ],
  },
  {
    id: 'sorapis',
    name: { en: 'Lago di Sorapis', ar: 'بحيرة سورابيس' },
    location: { en: 'Cortina d’Ampezzo, Dolomites, Italy', ar: 'كورتينا دامبيزو، الدولوميت، إيطاليا' },
    country: 'IT',
    distanceKm: 11.5,
    durationHours: 4,
    elevationGainM: 430,
    difficulty: 'moderate',
    featured: true,
    summary: {
      en: 'Forest path, then narrow ledges fitted with cables, ending at a milky turquoise lake under limestone walls.',
      ar: 'ممر في الغابة ثم حواف ضيقة مزوّدة بحبال فولاذية، وينتهي ببحيرة فيروزية تحت جدران من الحجر الجيري.',
    },
    season: { en: 'June to early October', ar: 'من يونيو إلى أوائل أكتوبر' },
    caution: {
      en: 'The cabled sections are exposed and slippery when wet. Turn back if there is ice, or if heights make you unsteady.',
      ar: 'المقاطع المزوّدة بالحبال مكشوفة وزلقة عند البلل. عُد أدراجك إن وجدت جليدًا أو كنت لا تتوازن في الأماكن المرتفعة.',
    },
    waypoints: [
      { name: { en: 'Passo Tre Croci', ar: 'ممر تري كروتشي' }, position: [46.556, 12.2046], elevation: 1809 },
      { name: { en: 'Cabled ledges', ar: 'الحواف المزوّدة بالحبال' }, position: [46.5335, 12.2262], elevation: 1880 },
      { name: { en: 'Lago di Sorapis', ar: 'بحيرة سورابيس' }, position: [46.5212, 12.2236], elevation: 1923 },
    ],
    route: [
      [46.556, 12.2046], [46.5548, 12.2102], [46.5517, 12.2151], [46.5479, 12.2189], [46.5431, 12.2224],
      [46.5384, 12.2251], [46.5335, 12.2262], [46.5287, 12.2249], [46.5246, 12.2243], [46.5212, 12.2236],
    ],
  },
  {
    id: 'petra-monastery',
    name: { en: 'Petra Monastery Trail', ar: 'درب الدير في البتراء' },
    location: { en: 'Wadi Musa, Jordan', ar: 'وادي موسى، الأردن' },
    country: 'JO',
    distanceKm: 8,
    durationHours: 4,
    elevationGainM: 300,
    difficulty: 'moderate',
    featured: false,
    summary: {
      en: 'Through the Siq and past the Treasury, then around 800 rock-cut steps up to Petra’s largest façade.',
      ar: 'عبر السيق ومرورًا بالخزنة، ثم نحو 800 درجة منحوتة في الصخر إلى أكبر واجهات البتراء.',
    },
    season: { en: 'March to May and September to November', ar: 'من مارس إلى مايو ومن سبتمبر إلى نوفمبر' },
    caution: {
      en: 'There is little shade, and flash floods can fill the Siq after rain. Start early, carry water and obey closures.',
      ar: 'الظل قليل، وقد تغمر السيول المفاجئة السيق بعد المطر. ابدأ مبكرًا واحمل الماء والتزم بقرارات الإغلاق.',
    },
    waypoints: [
      { name: { en: 'Visitor centre', ar: 'مركز الزوار' }, position: [30.3247, 35.4678], elevation: 1050 },
      { name: { en: 'The Treasury', ar: 'الخزنة' }, position: [30.3222, 35.4516], elevation: 940 },
      { name: { en: 'Qasr al-Bint', ar: 'قصر البنت' }, position: [30.3297, 35.44], elevation: 885 },
      { name: { en: 'The Monastery', ar: 'الدير' }, position: [30.3379, 35.431], elevation: 1060 },
    ],
    route: [
      [30.3247, 35.4678], [30.3236, 35.4629], [30.3226, 35.4583], [30.3221, 35.4552], [30.3222, 35.4516],
      [30.3246, 35.4486], [30.3281, 35.4468], [30.3295, 35.4433], [30.3297, 35.44], [30.3322, 35.4376],
      [30.3344, 35.4349], [30.3361, 35.4327], [30.3379, 35.431],
    ],
  },
  {
    id: 'fuji-yoshida',
    name: { en: 'Mount Fuji, Yoshida Trail', ar: 'جبل فوجي، مسار يوشيدا' },
    location: { en: 'Yamanashi, Japan', ar: 'ياماناشي، اليابان' },
    country: 'JP',
    distanceKm: 14,
    durationHours: 10,
    elevationGainM: 1470,
    difficulty: 'hard',
    featured: false,
    summary: {
      en: 'Volcanic switchbacks from the 5th station to the crater rim, with huts along the way up.',
      ar: 'منعطفات بركانية من المحطة الخامسة إلى حافة الفوهة، مع أكواخ على طول طريق الصعود.',
    },
    season: { en: 'Official season only, about 1 July to 10 September', ar: 'في الموسم الرسمي فقط، من 1 يوليو إلى 10 سبتمبر تقريبًا' },
    caution: {
      en: 'The trail has a fee, a daily limit and gate hours. The way down is a separate path, so follow the signs. Expect near-freezing wind at the top.',
      ar: 'للمسار رسوم وحد يومي لعدد المتسلقين وساعات محددة للبوابة. طريق النزول منفصل فاتبع اللافتات، وتوقّع رياحًا قريبة من التجمد في الأعلى.',
    },
    waypoints: [
      { name: { en: 'Subaru Line 5th station', ar: 'المحطة الخامسة (سوبارو لاين)' }, position: [35.3949, 138.733], elevation: 2305 },
      { name: { en: '6th station', ar: 'المحطة السادسة' }, position: [35.3893, 138.7437], elevation: 2390 },
      { name: { en: '8th station', ar: 'المحطة الثامنة' }, position: [35.3757, 138.7424], elevation: 3100 },
      { name: { en: 'Crater rim', ar: 'حافة الفوهة' }, position: [35.3668, 138.7337], elevation: 3710 },
    ],
    route: [
      [35.3949, 138.733], [35.3938, 138.7379], [35.3916, 138.7416], [35.3893, 138.7437], [35.3868, 138.7441],
      [35.3841, 138.7447], [35.3812, 138.7438], [35.3783, 138.7436], [35.3757, 138.7424], [35.3729, 138.7397],
      [35.3701, 138.7369], [35.3668, 138.7337],
    ],
  },
  {
    id: 'vernal-fall',
    name: { en: 'Mist Trail to Vernal Fall', ar: 'مسار ميست إلى شلال فيرنال' },
    location: { en: 'Yosemite National Park, USA', ar: 'متنزه يوسمايت الوطني، الولايات المتحدة' },
    country: 'US',
    distanceKm: 3.9,
    durationHours: 3,
    elevationGainM: 305,
    difficulty: 'hard',
    featured: false,
    summary: {
      en: 'Short and steep: a granite staircase climbs beside the waterfall, close enough to soak you in spring.',
      ar: 'قصير وشديد الانحدار: درج من الغرانيت يصعد بمحاذاة الشلال، وقد يبلّلك رذاذه تمامًا في الربيع.',
    },
    season: { en: 'Late spring to autumn; the lower steps close in winter', ar: 'من أواخر الربيع إلى الخريف، وتُغلق الدرجات السفلى شتاءً' },
    caution: {
      en: 'Wet granite is very slippery. Stay out of the water above the fall. Repair closures were announced for 2026, so check the park site first.',
      ar: 'الغرانيت المبلل زلق جدًا. لا تنزل إلى الماء أعلى الشلال. أُعلن عن إغلاقات للصيانة في 2026، فراجع موقع المتنزه أولًا.',
    },
    waypoints: [
      { name: { en: 'Happy Isles', ar: 'هابي آيلز' }, position: [37.7325, -119.5578], elevation: 1230 },
      { name: { en: 'Vernal Fall footbridge', ar: 'جسر شلال فيرنال' }, position: [37.7262, -119.5515], elevation: 1340 },
      { name: { en: 'Top of Vernal Fall', ar: 'أعلى شلال فيرنال' }, position: [37.7274, -119.5436], elevation: 1535 },
    ],
    route: [
      [37.7325, -119.5578], [37.7309, -119.5583], [37.7291, -119.5567], [37.7276, -119.5543], [37.7262, -119.5515],
      [37.7259, -119.5491], [37.7265, -119.5467], [37.7271, -119.5449], [37.7274, -119.5436],
    ],
  },
];

export const findTrail = (id: string | undefined) => trails.find((trail) => trail.id === id);
