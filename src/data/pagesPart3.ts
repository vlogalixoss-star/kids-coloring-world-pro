import { ColoringPage } from '../types/app';

const S = 'stroke="#111827" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF"';
const SN = 'stroke="#111827" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"';
const EYE = (cx: number, cy: number, r = 6) =>
  `<circle cx="${cx}" cy="${cy}" r="${r + 4}" ${S}/><circle cx="${cx}" cy="${cy}" r="${r - 1}" fill="#111827"/>`;
const GROUND = `<path d="M 30 355 Q 200 342 370 355" ${SN}/>`;

export const PAGES_PART_3: ColoringPage[] = [
  // ==========================================
  // 11. PROFESSIONS (10 pages)
  // ==========================================
  {
    id: 'prof_doctor',
    category: 'professions',
    difficulty: 'medium',
    name: { ar: 'طبيبة / طبيب', fr: 'Médecin', en: 'Doctor' },
    fact: {
      ar: 'يساعد الطبيب المرضى ويستخدم السماعة الطبية لفحص نبضات القلب!',
      fr: 'Le médecin soigne les malades et écoute le cœur avec son stéthoscope.',
      en: 'Doctors care for people and use a stethoscope to listen to heartbeats!',
    },
    numberHints: [
      { x: 200, y: 270, colorIndex: 3 },
      { x: 200, y: 155, colorIndex: 5 },
      { x: 200, y: 82, colorIndex: 1 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 134 352 L 146 218 L 254 218 L 266 352 Z" ${S}/>
      <path d="M 176 218 L 200 264 L 224 218" ${SN}/>
      <path d="M 164 222 Q 164 294 200 294 Q 236 294 236 222" ${SN}/>
      <circle cx="200" cy="306" r="14" ${S}/>
      <circle cx="200" cy="148" r="56" ${S}/>
      <rect x="166" y="70" width="68" height="30" rx="8" ${S}/>
      <path d="M 194 78 H 206 M 200 72 V 84" ${SN}/>
      ${EYE(180, 144, 5)}${EYE(220, 144, 5)}
      <path d="M 186 172 Q 200 184 214 172" ${SN}/>
    `,
  },
  {
    id: 'prof_teacher',
    category: 'professions',
    difficulty: 'medium',
    name: { ar: 'معلم / معلمة', fr: 'Professeur', en: 'Teacher' },
    fact: {
      ar: 'المعلم يعلّمنا القراءة والكتابة والعلوم بحب وصبر كل يوم!',
      fr: 'Le professeur nous apprend à lire, compter et découvrir le monde.',
      en: 'Teachers help us learn reading, math, and exciting science every day!',
    },
    numberHints: [
      { x: 266, y: 130, colorIndex: 4 },
      { x: 130, y: 270, colorIndex: 3 },
      { x: 130, y: 155, colorIndex: 5 },
    ],
    svgInner: `
      ${GROUND}
      <rect x="182" y="74" width="170" height="122" rx="10" ${S}/>
      <line x1="204" y1="108" x2="328" y2="108" ${SN}/><line x1="204" y1="138" x2="294" y2="138" ${SN}/>
      <path d="M 78 352 L 90 222 L 178 222 L 190 352 Z" ${S}/>
      <circle cx="134" cy="154" r="50" ${S}/>
      <circle cx="116" cy="148" r="14" ${S}/><circle cx="152" cy="148" r="14" ${S}/>
      <line x1="130" y1="148" x2="138" y2="148" ${SN}/>
      <circle cx="116" cy="148" r="4" fill="#111827"/><circle cx="152" cy="148" r="4" fill="#111827"/>
      <path d="M 122 174 Q 134 184 146 174" ${SN}/>
    `,
  },
  {
    id: 'prof_police',
    category: 'professions',
    difficulty: 'medium',
    name: { ar: 'شرطي', fr: 'Policier', en: 'Police Officer' },
    fact: {
      ar: 'الشرطي يحفظ النظام ويساعد الأطفال على عبور الشارع بأمان!',
      fr: 'Le policier veille sur la sécurité et aide à traverser la rue.',
      en: 'Police officers keep neighborhoods safe and help kids cross streets!',
    },
    numberHints: [
      { x: 200, y: 270, colorIndex: 3 },
      { x: 200, y: 84, colorIndex: 3 },
      { x: 234, y: 256, colorIndex: 2 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 134 352 L 146 220 L 254 220 L 266 352 Z" ${S}/>
      <polygon points="232,246 244,256 238,272 226,272 220,256" ${S}/>
      <circle cx="200" cy="154" r="54" ${S}/>
      <path d="M 142 114 L 156 64 L 244 64 L 258 114 Z" ${S}/>
      <rect x="136" y="106" width="128" height="16" rx="6" ${S}/>
      <circle cx="200" cy="86" r="10" ${S}/>
      ${EYE(180, 148, 5)}${EYE(220, 148, 5)}
      <path d="M 186 176 Q 200 188 214 176" ${SN}/>
    `,
  },
  {
    id: 'prof_firefighter',
    category: 'professions',
    difficulty: 'medium',
    name: { ar: 'رجل إطفاء', fr: 'Pompier', en: 'Firefighter' },
    fact: {
      ar: 'يرتدي رجل الإطفاء خوذة صفراء واقية لحماية نفسه أثناء إنقاذ الآخرين!',
      fr: 'Le pompier porte un casque solide pour protéger tout le monde.',
      en: 'Firefighters wear sturdy helmets and rush to rescue people bravely!',
    },
    numberHints: [
      { x: 200, y: 270, colorIndex: 1 },
      { x: 200, y: 88, colorIndex: 2 },
      { x: 200, y: 294, colorIndex: 2 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 134 352 L 146 220 L 254 220 L 266 352 Z" ${S}/>
      <rect x="142" y="276" width="116" height="24" ${S}/>
      <circle cx="200" cy="156" r="54" ${S}/>
      <path d="M 138 114 C 138 66, 262 66, 262 114 L 278 122 L 122 122 Z" ${S}/>
      <rect x="188" y="82" width="24" height="24" rx="4" ${S}/>
      ${EYE(180, 150, 5)}${EYE(220, 150, 5)}
      <path d="M 186 178 Q 200 188 214 178" ${SN}/>
    `,
  },
  {
    id: 'prof_chef',
    category: 'professions',
    difficulty: 'easy',
    name: { ar: 'طباخ ماهر', fr: 'Chef cuisinier', en: 'Chef' },
    fact: {
      ar: 'يرتدي الطباخ قبعة بيضاء عالية ويُحضّر أشهى الأطباق والحلويات!',
      fr: 'Le chef porte une grande toque et prépare de délicieux plats.',
      en: 'Chefs wear tall puffy hats and cook yummy, healthy meals for everyone!',
    },
    numberHints: [
      { x: 200, y: 74, colorIndex: 2 },
      { x: 200, y: 275, colorIndex: 1 },
      { x: 200, y: 222, colorIndex: 3 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 134 352 L 146 224 L 254 224 L 266 352 Z" ${S}/>
      <circle cx="182" cy="264" r="7" ${S}/><circle cx="182" cy="298" r="7" ${S}/>
      <circle cx="218" cy="264" r="7" ${S}/><circle cx="218" cy="298" r="7" ${S}/>
      <circle cx="200" cy="166" r="52" ${S}/>
      <path d="M 152 122 L 152 94 C 132 84, 146 48, 178 56 C 188 38, 212 38, 222 56 C 254 48, 268 84, 248 94 L 248 122 Z" ${S}/>
      ${EYE(182, 160, 5)}${EYE(218, 160, 5)}
      <path d="M 176 184 Q 188 194 200 184 Q 212 194 224 184" ${SN}/>
    `,
  },
  {
    id: 'prof_astronaut',
    category: 'professions',
    difficulty: 'medium',
    name: { ar: 'رائد فضاء', fr: 'Astronaute', en: 'Astronaut' },
    fact: {
      ar: 'يرتدي رائد الفضاء بدلة خاصة وخوذة ليتنفس ويستكشف القمر!',
      fr: 'L’astronaute porte une combinaison spéciale pour explorer l’espace.',
      en: 'Astronauts wear special space suits and helmets to float in space!',
    },
    numberHints: [
      { x: 200, y: 145, colorIndex: 3 },
      { x: 200, y: 270, colorIndex: 5 },
      { x: 118, y: 264, colorIndex: 1 },
    ],
    svgInner: `
      <rect x="148" y="218" width="104" height="114" rx="22" ${S}/>
      <rect x="100" y="230" width="48" height="30" rx="12" ${S}/>
      <rect x="252" y="230" width="48" height="30" rx="12" ${S}/>
      <rect x="158" y="324" width="32" height="36" rx="10" ${S}/>
      <rect x="210" y="324" width="32" height="36" rx="10" ${S}/>
      <rect x="176" y="248" width="48" height="34" rx="6" ${S}/>
      <circle cx="200" cy="146" r="68" ${S}/>
      <ellipse cx="200" cy="148" rx="48" ry="38" ${S}/>
      ${EYE(184, 144, 5)}${EYE(216, 144, 5)}
      <path d="M 188 164 Q 200 174 212 164" ${SN}/>
    `,
  },
  {
    id: 'prof_farmer',
    category: 'professions',
    difficulty: 'easy',
    name: { ar: 'مزارع', fr: 'Fermier', en: 'Farmer' },
    fact: {
      ar: 'يزرع المزارع الخضروات والفواكه الطازجة لتصل إلى موائدنا كل يوم!',
      fr: 'Le fermier cultive de bons légumes et fruits dans ses champs.',
      en: 'Farmers plant seeds and grow fresh fruits and vegetables for everyone!',
    },
    numberHints: [
      { x: 200, y: 94, colorIndex: 2 },
      { x: 200, y: 278, colorIndex: 3 },
      { x: 200, y: 228, colorIndex: 1 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 134 352 L 146 220 L 254 220 L 266 352 Z" ${S}/>
      <rect x="158" y="248" width="84" height="104" ${S}/>
      <circle cx="200" cy="156" r="52" ${S}/>
      <ellipse cx="200" cy="112" rx="84" ry="16" ${S}/>
      <path d="M 156 106 L 168 62 L 232 62 L 244 106 Z" ${S}/>
      ${EYE(182, 152, 5)}${EYE(218, 152, 5)}
      <path d="M 186 178 Q 200 188 214 178" ${SN}/>
    `,
  },
  {
    id: 'prof_pilot',
    category: 'professions',
    difficulty: 'medium',
    name: { ar: 'طيار', fr: 'Pilote', en: 'Pilot' },
    fact: {
      ar: 'يقود الطيار الطائرة بمهارة وأمان عبر السحاب بين المدن!',
      fr: 'Le pilote dirige l’avion avec précision au-dessus des nuages.',
      en: 'Pilots fly airplanes high in the sky and guide travelers safely!',
    },
    numberHints: [
      { x: 200, y: 270, colorIndex: 3 },
      { x: 200, y: 88, colorIndex: 2 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 134 352 L 146 220 L 254 220 L 266 352 Z" ${S}/>
      <polygon points="192,222 208,222 212,286 200,302 188,286" ${S}/>
      <circle cx="200" cy="154" r="54" ${S}/>
      <path d="M 142 114 L 154 66 L 246 66 L 258 114 Z" ${S}/>
      <rect x="136" y="106" width="128" height="14" rx="6" ${S}/>
      <rect x="164" y="138" width="28" height="18" rx="6" ${S}/>
      <rect x="208" y="138" width="28" height="18" rx="6" ${S}/>
      <path d="M 186 178 Q 200 188 214 178" ${SN}/>
    `,
  },
  {
    id: 'prof_painter',
    category: 'professions',
    difficulty: 'easy',
    name: { ar: 'رسام مبدع', fr: 'Artiste peintre', en: 'Painter Artist' },
    fact: {
      ar: 'يمزج الرسام الألوان الجميلة على لوحة الألوان ليرسم لوحات مبهجة!',
      fr: 'L’artiste mélange les couleurs sur sa palette pour créer des tableaux.',
      en: 'Artists mix bright colors on a palette to paint wonderful pictures!',
    },
    numberHints: [
      { x: 200, y: 200, colorIndex: 7 },
      { x: 146, y: 148, colorIndex: 1 },
      { x: 212, y: 122, colorIndex: 2 },
      { x: 266, y: 166, colorIndex: 3 },
    ],
    svgInner: `
      <path d="M 196 314 C 122 314, 72 256, 76 184 C 80 110, 150 68, 226 78 C 296 88, 336 144, 316 198 C 302 232, 260 226, 250 250 C 242 272, 254 314, 196 314 Z" ${S}/>
      <circle cx="144" cy="148" r="22" ${S}/><circle cx="212" cy="122" r="22" ${S}/>
      <circle cx="268" cy="166" r="22" ${S}/><circle cx="136" cy="218" r="22" ${S}/>
      <circle cx="204" cy="256" r="18" ${S}/>
    `,
  },
  {
    id: 'prof_builder',
    category: 'professions',
    difficulty: 'medium',
    name: { ar: 'مهندس بناء', fr: 'Bâtisseur', en: 'Builder' },
    fact: {
      ar: 'يبني المهندس البيوت والمدارس والجسور ويرتدي خوذة الأمان!',
      fr: 'Le bâtisseur construit des maisons et des écoles avec son casque.',
      en: 'Builders design and build cozy houses, schools, and sturdy bridges!',
    },
    numberHints: [
      { x: 200, y: 88, colorIndex: 2 },
      { x: 200, y: 270, colorIndex: 5 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 134 352 L 146 220 L 254 220 L 266 352 Z" ${S}/>
      <rect x="158" y="256" width="84" height="96" ${S}/>
      <circle cx="200" cy="156" r="54" ${S}/>
      <path d="M 138 118 C 138 68, 262 68, 262 118 Z" ${S}/>
      <rect x="128" y="114" width="144" height="14" rx="6" ${S}/>
      ${EYE(180, 152, 5)}${EYE(220, 152, 5)}
      <path d="M 186 178 Q 200 188 214 178" ${SN}/>
    `,
  },

  // ==========================================
  // 12. SPACE (10 pages)
  // ==========================================
  {
    id: 'space_saturn',
    category: 'space',
    difficulty: 'easy',
    name: { ar: 'كوكب زحل', fr: 'Saturne', en: 'Saturn Planet' },
    fact: {
      ar: 'كوكب زحل مشهور بحلقاته الدائرية المذهلة المكونة من الجليد والصخور!',
      fr: 'La planète Saturne est célèbre pour ses magnifiques anneaux glacés.',
      en: 'Saturn is famous for its giant spinning rings made of ice and dust!',
    },
    numberHints: [
      { x: 200, y: 170, colorIndex: 5 },
      { x: 96, y: 220, colorIndex: 2 },
    ],
    svgInner: `
      <circle cx="200" cy="200" r="88" ${S}/>
      <path d="M 88 216 C 42 232, 48 258, 126 244 C 194 232, 268 206, 336 176 C 368 162, 360 138, 304 156" ${SN}/>
      <ellipse cx="200" cy="200" rx="158" ry="38" transform="rotate(-18 200 200)" ${SN}/>
      <circle cx="96" cy="96" r="10" ${S}/><circle cx="310" cy="296" r="12" ${S}/>
    `,
  },
  {
    id: 'space_rocket2',
    category: 'space',
    difficulty: 'medium',
    name: { ar: 'سفينة فضائية', fr: 'Vaisseau spatial', en: 'Space Explorer' },
    fact: {
      ar: 'تطير المركبات الفضائية لاكتشاف الكواكب البعيدة والمجرات!',
      fr: 'Les vaisseaux spatiaux voyagent loin pour observer les planètes.',
      en: 'Spacecraft zoom past twinkling stars to explore distant planets!',
    },
    numberHints: [
      { x: 200, y: 165, colorIndex: 3 },
      { x: 200, y: 224, colorIndex: 2 },
      { x: 140, y: 245, colorIndex: 1 },
    ],
    svgInner: `
      <polygon points="82,94 90,114 112,114 94,126 100,146 82,134 64,146 70,126 52,114 74,114" ${S}/>
      <path d="M 164 268 L 122 308 L 154 234 Z" ${S}/>
      <path d="M 236 268 L 278 308 L 246 234 Z" ${S}/>
      <path d="M 200 66 C 248 114, 248 214, 232 276 L 168 276 C 152 214, 152 114, 200 66 Z" ${S}/>
      <circle cx="200" cy="176" r="24" ${S}/>
      <path d="M 180 276 Q 200 344 220 276 Z" ${S}/>
    `,
  },
  {
    id: 'space_ufo',
    category: 'space',
    difficulty: 'easy',
    name: { ar: 'طبق طائر لطيف', fr: 'Soucoupe volante', en: 'Friendly UFO' },
    fact: {
      ar: 'رحلة خيالية مرحة إلى عالم الكواكب والنجوم في الفضاء الواسع!',
      fr: 'Un vaisseau rigolo pour voyager dans l’imaginaire vers les étoiles.',
      en: 'A playful sci-fi spaceship zooming softly among stars and moons!',
    },
    numberHints: [
      { x: 200, y: 150, colorIndex: 3 },
      { x: 200, y: 215, colorIndex: 6 },
      { x: 140, y: 215, colorIndex: 2 },
    ],
    svgInner: `
      <path d="M 126 184 C 126 108, 274 108, 274 184 Z" ${S}/>
      <ellipse cx="200" cy="212" rx="132" ry="42" ${S}/>
      <circle cx="122" cy="214" r="14" ${S}/><circle cx="200" cy="224" r="14" ${S}/><circle cx="278" cy="214" r="14" ${S}/>
      <line x1="154" y1="254" x2="132" y2="316" ${SN}/><line x1="246" y1="254" x2="268" y2="316" ${SN}/>
      <circle cx="200" cy="156" r="16" ${S}/>
    `,
  },
  {
    id: 'space_earth',
    category: 'space',
    difficulty: 'medium',
    name: { ar: 'كوكب الأرض', fr: 'Planète Terre', en: 'Planet Earth' },
    fact: {
      ar: 'كوكب الأرض هو بيتنا الأزرق الجميل المليء بالمحيطات والغابات!',
      fr: 'La Terre est notre belle planète bleue remplie d’océans et de forêts.',
      en: 'Planet Earth is our blue and green home filled with oceans and forests!',
    },
    numberHints: [
      { x: 200, y: 200, colorIndex: 3 },
      { x: 142, y: 164, colorIndex: 4 },
      { x: 254, y: 224, colorIndex: 4 },
    ],
    svgInner: `
      <circle cx="200" cy="200" r="118" ${S}/>
      <path d="M 114 142 C 138 118, 178 134, 172 174 C 168 206, 134 218, 118 248 C 94 220, 88 172, 114 142 Z" ${S}/>
      <path d="M 224 128 C 258 114, 294 148, 286 196 C 276 238, 244 278, 214 268 C 194 260, 214 206, 206 184 C 198 164, 204 138, 224 128 Z" ${S}/>
      ${EYE(176, 198, 4)}${EYE(224, 198, 4)}
      <path d="M 186 226 Q 200 238 214 226" ${SN}/>
    `,
  },
  {
    id: 'space_shooting_star',
    category: 'space',
    difficulty: 'easy',
    name: { ar: 'شهاب لامع', fr: 'Étoile filante', en: 'Shooting Star' },
    fact: {
      ar: 'الشهاب نجمة سريعة تترك خلفها ذيلاً مضيئاً في سماء الليل!',
      fr: 'L’étoile filante trace une jolie traînée lumineuse dans le ciel.',
      en: 'Shooting stars streak brightly across the night sky with glowing tails!',
    },
    numberHints: [
      { x: 256, y: 158, colorIndex: 2 },
      { x: 146, y: 230, colorIndex: 5 },
    ],
    svgInner: `
      <path d="M 218 158 Q 146 218 68 256" ${SN}/>
      <path d="M 228 192 Q 162 248 86 294" ${SN}/>
      <path d="M 244 220 Q 186 276 122 326" ${SN}/>
      <polygon points="266,76 286,126 340,130 298,164 312,218 266,188 220,218 234,164 192,130 246,126" ${S}/>
    `,
  },
  {
    id: 'space_moon_crater',
    category: 'space',
    difficulty: 'easy',
    name: { ar: 'القمر البدر', fr: 'Pleine Lune', en: 'Full Moon' },
    fact: {
      ar: 'القمر يدور حول كوكب الأرض وعلى سطحه فوهات دائرية رائعة.',
      fr: 'La lune tourne autour de la Terre avec ses jolis cratères ronds.',
      en: 'The moon orbits Earth and has round craters across its dusty surface!',
    },
    numberHints: [
      { x: 200, y: 200, colorIndex: 2 },
      { x: 138, y: 144, colorIndex: 5 },
    ],
    svgInner: `
      <circle cx="200" cy="200" r="118" ${S}/>
      <circle cx="142" cy="144" r="24" ${S}/><circle cx="254" cy="156" r="18" ${S}/>
      <circle cx="236" cy="258" r="28" ${S}/><circle cx="144" cy="242" r="14" ${S}/>
      ${EYE(176, 194, 5)}${EYE(224, 194, 5)}
      <path d="M 184 222 Q 200 236 216 222" ${SN}/>
    `,
  },
  {
    id: 'space_telescope',
    category: 'space',
    difficulty: 'medium',
    name: { ar: 'تلسكوب الفضاء', fr: 'Télescope', en: 'Telescope' },
    fact: {
      ar: 'التلسكوب يقرّب لنا الكواكب والنجوم البعيدة لنشاهدها بوضوح!',
      fr: 'Le télescope permet de voir les étoiles et planètes de très près.',
      en: 'Telescopes magnify distant stars and planets so we can study space!',
    },
    numberHints: [
      { x: 196, y: 150, colorIndex: 3 },
      { x: 294, y: 108, colorIndex: 2 },
    ],
    svgInner: `
      ${GROUND}
      <line x1="200" y1="200" x2="128" y2="348" ${SN}/><line x1="200" y1="200" x2="200" y2="348" ${SN}/>
      <line x1="200" y1="200" x2="272" y2="348" ${SN}/>
      <polygon points="102,188 286,96 308,144 122,226" ${S}/>
      <ellipse cx="297" cy="120" rx="14" ry="26" transform="rotate(-24 297 120)" ${S}/>
      <circle cx="200" cy="196" r="18" ${S}/>
    `,
  },
  {
    id: 'space_shuttle',
    category: 'space',
    difficulty: 'advanced',
    name: { ar: 'مكوك فضائي', fr: 'Navette spatiale', en: 'Space Shuttle' },
    fact: {
      ar: 'ينطلق المكوك الفضائي مثل الصاروخ ثم يهبط على المدرج مثل الطائرة!',
      fr: 'La navette décolle comme une fusée et atterrit comme un avion.',
      en: 'Space shuttles launch like rockets and glide back home like airplanes!',
    },
    numberHints: [
      { x: 200, y: 190, colorIndex: 3 },
      { x: 112, y: 264, colorIndex: 1 },
      { x: 200, y: 318, colorIndex: 5 },
    ],
    svgInner: `
      <path d="M 156 176 L 84 282 L 156 266 Z" ${S}/>
      <path d="M 244 176 L 316 282 L 244 266 Z" ${S}/>
      <path d="M 200 58 C 236 98, 240 186, 236 276 L 164 276 C 160 186, 164 98, 200 58 Z" ${S}/>
      <rect x="184" y="138" width="32" height="18" rx="6" ${S}/>
      <line x1="200" y1="210" x2="200" y2="276" ${SN}/>
      <path d="M 176 276 Q 200 344 224 276 Z" ${S}/>
    `,
  },
  {
    id: 'space_comet',
    category: 'space',
    difficulty: 'easy',
    name: { ar: 'مذنب ثلجي', fr: 'Comète', en: 'Space Comet' },
    fact: {
      ar: 'المذنب كرة من الجليد والغبار تدور حول الشمس ولها ذيل لامع!',
      fr: 'La comète est une boule de glace avec une belle queue lumineuse.',
      en: 'Comets are giant snowballs flying through space with bright tails!',
    },
    numberHints: [
      { x: 258, y: 146, colorIndex: 3 },
      { x: 142, y: 244, colorIndex: 2 },
    ],
    svgInner: `
      <path d="M 224 128 Q 146 198 76 264 Q 124 266 154 248 Q 122 296 98 326 Q 176 278 242 206 Z" ${S}/>
      <circle cx="256" cy="148" r="54" ${S}/>
      <circle cx="242" cy="134" r="10" ${S}/><circle cx="274" cy="162" r="12" ${S}/>
    `,
  },
  {
    id: 'space_astro_flag',
    category: 'space',
    difficulty: 'medium',
    name: { ar: 'علم على القمر', fr: 'Drapeau sur la Lune', en: 'Moon Landing' },
    fact: {
      ar: 'ترك رواد الفضاء آثار أقدامهم وعَلَماً جميلاً على سطح القمر!',
      fr: 'Les astronautes ont posé un drapeau sur le sol poussiéreux de la Lune.',
      en: 'Astronauts planted a proud flag on the rocky surface of the Moon!',
    },
    numberHints: [
      { x: 230, y: 130, colorIndex: 1 },
      { x: 200, y: 315, colorIndex: 2 },
    ],
    svgInner: `
      <path d="M 36 284 Q 200 246 364 284 L 364 354 L 36 354 Z" ${S}/>
      <line x1="168" y1="84" x2="168" y2="278" ${SN}/>
      <path d="M 168 88 L 306 88 L 284 128 L 306 168 L 168 168 Z" ${S}/>
      <polygon points="224,104 230,120 248,120 234,130 240,146 224,136 208,146 214,130 200,120 218,120" ${S}/>
      <ellipse cx="114" cy="316" rx="28" ry="12" ${S}/>
      <ellipse cx="268" cy="316" rx="34" ry="14" ${S}/>
    `,
  },

  // ==========================================
  // 13. DINOSAURS (10 pages)
  // ==========================================
  {
    id: 'dino_trex',
    category: 'dinosaurs',
    difficulty: 'medium',
    name: { ar: 'تي-ريكس لطيف', fr: 'T-Rex rigolo', en: 'Friendly T-Rex' },
    fact: {
      ar: 'كان التي-ريكس يمشي على قدمين خلفيتين قويتين منذ ملايين السنين!',
      fr: 'Le T-Rex marchait sur ses deux grandes pattes il y a longtemps.',
      en: 'T-Rex walked on two big strong legs millions of years ago!',
    },
    numberHints: [
      { x: 196, y: 230, colorIndex: 4 },
      { x: 174, y: 120, colorIndex: 4 },
      { x: 256, y: 215, colorIndex: 2 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 226 244 Q 308 262 336 224 Q 302 288 222 288 Z" ${S}/>
      <ellipse cx="196" cy="242" rx="54" ry="64" ${S}/>
      <rect x="158" y="294" width="28" height="58" rx="10" ${S}/>
      <rect x="214" y="294" width="28" height="58" rx="10" ${S}/>
      <path d="M 148 214 L 116 226" ${SN}/>
      <path d="M 122 108 C 122 74, 212 72, 224 114 C 234 148, 224 190, 196 190 L 142 162 L 178 156 L 136 144 Z" ${S}/>
      ${EYE(162, 108, 5)}
      <polygon points="222,126 242,134 224,144" ${S}/><polygon points="228,156 248,164 230,174" ${S}/>
    `,
  },
  {
    id: 'dino_triceratops',
    category: 'dinosaurs',
    difficulty: 'medium',
    name: { ar: 'ترايسيراتوبس', fr: 'Tricératops', en: 'Triceratops' },
    fact: {
      ar: 'للترايسيراتوبس ثلاثة قرون قوية ودرع عريض حول عنقه وكان يأكل النباتات!',
      fr: 'Le tricératops avait trois cornes et mangeait des plantes vertes.',
      en: 'Triceratops had three horns and a big frill, and only ate leafy plants!',
    },
    numberHints: [
      { x: 224, y: 245, colorIndex: 4 },
      { x: 144, y: 158, colorIndex: 5 },
      { x: 96, y: 148, colorIndex: 2 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 284 234 Q 334 244 340 218 Q 318 264 278 264 Z" ${S}/>
      <ellipse cx="222" cy="242" rx="76" ry="56" ${S}/>
      <rect x="164" y="286" width="24" height="66" rx="10" ${S}/>
      <rect x="246" y="286" width="24" height="66" rx="10" ${S}/>
      <ellipse cx="152" cy="166" rx="40" ry="52" transform="rotate(-22 152 166)" ${S}/>
      <polygon points="122,134 86,104 134,120" ${S}/>
      <ellipse cx="122" cy="186" rx="44" ry="30" ${S}/>
      <polygon points="84,174 68,148 98,166" ${S}/>
      ${EYE(124, 174, 5)}
    `,
  },
  {
    id: 'dino_brachiosaurus',
    category: 'dinosaurs',
    difficulty: 'easy',
    name: { ar: 'براكيوصورس', fr: 'Brachiosaure', en: 'Brachiosaurus' },
    fact: {
      ar: 'كان البراكيوصورس عملاقاً مسالماً بعنق طويل يصل لأعلى الأشجار!',
      fr: 'Le brachiosaure avait un très long cou pour manger en haut des arbres.',
      en: 'Brachiosaurus was a gentle giant with a super long neck to reach treetops!',
    },
    numberHints: [
      { x: 224, y: 245, colorIndex: 4 },
      { x: 140, y: 165, colorIndex: 4 },
      { x: 224, y: 220, colorIndex: 2 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 284 246 Q 344 268 352 246 Q 324 294 272 284 Z" ${S}/>
      <ellipse cx="226" cy="252" rx="74" ry="54" ${S}/>
      <rect x="172" y="294" width="24" height="58" rx="10" ${S}/>
      <rect x="246" y="294" width="24" height="58" rx="10" ${S}/>
      <path d="M 164 242 Q 134 166 138 94 L 166 94 Q 166 164 196 226 Z" ${S}/>
      <ellipse cx="144" cy="94" rx="34" ry="24" ${S}/>
      ${EYE(142, 90, 4)}
      <circle cx="216" cy="238" r="14" ${S}/><circle cx="252" cy="256" r="12" ${S}/>
    `,
  },
  {
    id: 'dino_stegosaurus',
    category: 'dinosaurs',
    difficulty: 'medium',
    name: { ar: 'ستيغوصورس', fr: 'Stégosaure', en: 'Stegosaurus' },
    fact: {
      ar: 'للستيغوصورس صفائح مثلثة رائعة على ظهره تحميه وتنظم حرارته!',
      fr: 'Le stégosaure portait de grandes plaques en triangle sur le dos.',
      en: 'Stegosaurus wore rows of big diamond plates all along its back!',
    },
    numberHints: [
      { x: 210, y: 245, colorIndex: 4 },
      { x: 186, y: 146, colorIndex: 5 },
      { x: 236, y: 146, colorIndex: 1 },
    ],
    svgInner: `
      ${GROUND}
      <polygon points="158,184 182,134 204,180" ${S}/>
      <polygon points="204,180 232,126 254,182" ${S}/>
      <polygon points="252,188 278,144 294,200" ${S}/>
      <path d="M 278 238 Q 332 246 342 222 Q 320 270 272 270 Z" ${S}/>
      <ellipse cx="210" cy="242" rx="82" ry="56" ${S}/>
      <rect x="156" y="286" width="24" height="66" rx="10" ${S}/>
      <rect x="236" y="286" width="24" height="66" rx="10" ${S}/>
      <ellipse cx="114" cy="238" rx="34" ry="22" ${S}/>
      ${EYE(108, 232, 4)}
    `,
  },
  {
    id: 'dino_pterodactyl',
    category: 'dinosaurs',
    difficulty: 'medium',
    name: { ar: 'بتيروداكتيل طائر', fr: 'Ptérodactyle', en: 'Pterodactyl' },
    fact: {
      ar: 'كان البتيروداكتيل يطير بجناحيه الكبيرين فوق البحار والغابات القديمة!',
      fr: 'Le ptérodactyle planait haut dans le ciel avec ses grandes ailes.',
      en: 'Pterodactyls soared high above ancient seas on giant leather wings!',
    },
    numberHints: [
      { x: 200, y: 210, colorIndex: 5 },
      { x: 108, y: 150, colorIndex: 2 },
      { x: 200, y: 112, colorIndex: 1 },
    ],
    svgInner: `
      <path d="M 164 188 L 48 122 Q 72 204 166 226 Z" ${S}/>
      <path d="M 236 188 L 352 122 Q 328 204 234 226 Z" ${S}/>
      <ellipse cx="200" cy="212" rx="38" ry="56" ${S}/>
      <path d="M 184 146 L 200 72 L 220 146 Z" ${S}/>
      <ellipse cx="200" cy="148" rx="28" ry="24" ${S}/>
      <polygon points="186,158 214,158 200,204" ${S}/>
      ${EYE(188, 144, 4)}${EYE(212, 144, 4)}
    `,
  },
  {
    id: 'dino_egg',
    category: 'dinosaurs',
    difficulty: 'easy',
    name: { ar: 'صغير الديناصور', fr: 'Bébé dinosaure', en: 'Baby Dino in Egg' },
    fact: {
      ar: 'صغار الديناصورات كانت تفقس من بيوض كبيرة مثل السلاحف والطيور!',
      fr: 'Les bébés dinosaures sortaient de gros œufs tout ronds.',
      en: 'Baby dinosaurs hatched out of big spotted eggs just like little birds!',
    },
    numberHints: [
      { x: 200, y: 145, colorIndex: 4 },
      { x: 200, y: 270, colorIndex: 2 },
    ],
    svgInner: `
      ${GROUND}
      <circle cx="200" cy="154" r="54" ${S}/>
      <polygon points="184,102 200,76 216,102" ${S}/>
      ${EYE(180, 146, 5)}${EYE(220, 146, 5)}
      <path d="M 186 172 Q 200 184 214 172" ${SN}/>
      <path d="M 118 224 L 154 242 L 182 214 L 214 244 L 244 216 L 282 224 C 288 308, 250 346, 200 346 C 150 346, 112 308, 118 224 Z" ${S}/>
      <circle cx="164" cy="284" r="14" ${S}/><circle cx="236" cy="296" r="16" ${S}/>
    `,
  },
  {
    id: 'dino_ankylosaurus',
    category: 'dinosaurs',
    difficulty: 'advanced',
    name: { ar: 'أنكيلوصورس', fr: 'Ankylosaure', en: 'Ankylosaurus' },
    fact: {
      ar: 'كان للأنكيلوصورس درع قوي ومطرقة في نهاية ذيله للدفاع عن نفسه!',
      fr: 'L’ankylosaure avait une carapace solide et une massue au bout de sa queue.',
      en: 'Ankylosaurus wore tough body armor and carried a club on its tail!',
    },
    numberHints: [
      { x: 200, y: 225, colorIndex: 7 },
      { x: 334, y: 245, colorIndex: 5 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 272 248 L 326 248" ${SN}/>
      <circle cx="334" cy="248" r="22" ${S}/>
      <path d="M 122 252 C 122 164, 278 164, 278 252 Z" ${S}/>
      <polygon points="148,194 166,154 184,186" ${S}/>
      <polygon points="190,180 208,144 226,182" ${S}/>
      <polygon points="232,188 250,154 264,196" ${S}/>
      <rect x="142" y="252" width="24" height="98" rx="8" ${S}/>
      <rect x="234" y="252" width="24" height="98" rx="8" ${S}/>
      <ellipse cx="104" cy="236" rx="38" ry="26" ${S}/>
      ${EYE(98, 228, 4)}
    `,
  },
  {
    id: 'dino_spinosaurus',
    category: 'dinosaurs',
    difficulty: 'advanced',
    name: { ar: 'سبينوصورس', fr: 'Spinosaure', en: 'Spinosaurus' },
    fact: {
      ar: 'يتميز السبينوصورس بشراع كبير على ظهره وكان يحب السباحة وصيد الأسماك!',
      fr: 'Le spinosaure avait une grande voile sur le dos et aimait nager.',
      en: 'Spinosaurus had a giant fan-shaped sail on its back and loved swimming!',
    },
    numberHints: [
      { x: 204, y: 120, colorIndex: 5 },
      { x: 204, y: 240, colorIndex: 4 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 164 200 C 164 94, 254 94, 254 200 Z" ${S}/>
      <line x1="186" y1="126" x2="186" y2="196" ${SN}/><line x1="210" y1="114" x2="210" y2="196" ${SN}/>
      <line x1="234" y1="128" x2="234" y2="196" ${SN}/>
      <path d="M 264 236 Q 332 252 342 220 Q 320 278 258 274 Z" ${S}/>
      <ellipse cx="206" cy="242" rx="68" ry="52" ${S}/>
      <rect x="164" y="284" width="24" height="68" rx="10" ${S}/>
      <rect x="224" y="284" width="24" height="68" rx="10" ${S}/>
      <ellipse cx="118" cy="186" rx="44" ry="22" ${S}/>
      ${EYE(124, 180, 4)}
    `,
  },
  {
    id: 'dino_raptor',
    category: 'dinosaurs',
    difficulty: 'medium',
    name: { ar: 'فيلوسيرابتور', fr: 'Vélociraptor', en: 'Quick Raptor' },
    fact: {
      ar: 'كان الفيلوسيرابتور ديناصوراً صغيراً وسريع الجري ومغطى بالريش الخفيف!',
      fr: 'Le vélociraptor était un petit dinosaure très rapide et agile.',
      en: 'Raptors were small, super-speedy dinosaurs with light feathers!',
    },
    numberHints: [
      { x: 196, y: 215, colorIndex: 1 },
      { x: 124, y: 120, colorIndex: 5 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 238 228 L 340 202 L 246 254 Z" ${S}/>
      <ellipse cx="196" cy="224" rx="54" ry="40" ${S}/>
      <rect x="172" y="256" width="20" height="96" rx="8" ${S}/>
      <rect x="212" y="256" width="20" height="96" rx="8" ${S}/>
      <path d="M 152 212 L 138 142 L 166 142 L 178 198 Z" ${S}/>
      <ellipse cx="132" cy="134" rx="40" ry="22" ${S}/>
      ${EYE(138, 128, 4)}
    `,
  },
  {
    id: 'dino_plesiosaur',
    category: 'dinosaurs',
    difficulty: 'easy',
    name: { ar: 'بليسيوصور بحري', fr: 'Plésiosaure', en: 'Sea Plesiosaur' },
    fact: {
      ar: 'عاش البليسيوصور في البحار القديمة وله عنق طويل وأربع زعانف كبيرة!',
      fr: 'Le plésiosaure nageait dans les anciens océans avec ses quatre nageoires.',
      en: 'Plesiosaurs swam through ancient oceans using four big paddle flippers!',
    },
    numberHints: [
      { x: 222, y: 245, colorIndex: 3 },
      { x: 146, y: 155, colorIndex: 4 },
    ],
    svgInner: `
      <path d="M 30 318 Q 90 302 150 318 T 270 318 T 370 318" ${SN}/>
      <ellipse cx="182" cy="284" rx="16" ry="34" transform="rotate(24 182 284)" ${S}/>
      <ellipse cx="264" cy="284" rx="16" ry="34" transform="rotate(-24 264 284)" ${S}/>
      <ellipse cx="224" cy="242" rx="74" ry="44" ${S}/>
      <path d="M 164 232 Q 132 168 142 106 L 166 106 Q 158 164 192 216 Z" ${S}/>
      <ellipse cx="144" cy="102" rx="30" ry="20" ${S}/>
      ${EYE(142, 98, 4)}
    `,
  },

  // ==========================================
  // 14. STORIES & FANTASY (10 pages)
  // ==========================================
  {
    id: 'fan_castle',
    category: 'fantasy',
    difficulty: 'medium',
    name: { ar: 'قلعة الأحلام', fr: 'Château magique', en: 'Magic Castle' },
    fact: {
      ar: 'في القصص الخيالية، تلمع أبراج القلعة بالأعلام الملونة وسط الغيوم!',
      fr: 'Dans les contes, le château a de hautes tours avec des drapeaux.',
      en: 'Fairy tale castles rise high with tall pointed towers and fluttering flags!',
    },
    numberHints: [
      { x: 200, y: 245, colorIndex: 8 },
      { x: 102, y: 136, colorIndex: 3 },
      { x: 200, y: 84, colorIndex: 6 },
    ],
    svgInner: `
      ${GROUND}
      <rect x="128" y="196" width="144" height="156" ${S}/>
      <rect x="76" y="164" width="52" height="188" ${S}/>
      <rect x="272" y="164" width="52" height="188" ${S}/>
      <rect x="168" y="124" width="64" height="72" ${S}/>
      <polygon points="68,164 102,102 136,164" ${S}/>
      <polygon points="264,164 298,102 332,164" ${S}/>
      <polygon points="158,124 200,56 242,124" ${S}/>
      <path d="M 176 352 L 176 286 A 24 24 0 0 1 224 286 L 224 352 Z" ${S}/>
      <rect x="92" y="206" width="20" height="34" rx="10" ${S}/>
      <rect x="288" y="206" width="20" height="34" rx="10" ${S}/>
    `,
  },
  {
    id: 'fan_dragon',
    category: 'fantasy',
    difficulty: 'medium',
    name: { ar: 'تنين لطيف', fr: 'Dragon gentil', en: 'Friendly Dragon' },
    fact: {
      ar: 'التنين اللطيف في القصص يحب الطيران وحراسة الكنوز المضحكة!',
      fr: 'Ce gentil dragon adore voler et jouer dans les nuages.',
      en: 'Friendly storybook dragons love flying with tiny wings and big smiles!',
    },
    numberHints: [
      { x: 200, y: 256, colorIndex: 4 },
      { x: 200, y: 148, colorIndex: 4 },
      { x: 280, y: 184, colorIndex: 5 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 244 218 L 318 164 L 298 232 Z" ${S}/>
      <path d="M 254 276 Q 326 288 338 242 Q 308 312 246 302 Z" ${S}/>
      <ellipse cx="200" cy="264" rx="64" ry="58" ${S}/>
      <ellipse cx="200" cy="272" rx="34" ry="40" ${S}/>
      <rect x="148" y="304" width="26" height="48" rx="10" ${S}/>
      <rect x="226" y="304" width="26" height="48" rx="10" ${S}/>
      <polygon points="154,104 142,66 176,92" ${S}/>
      <polygon points="246,104 258,66 224,92" ${S}/>
      <circle cx="200" cy="148" r="54" ${S}/>
      <ellipse cx="200" cy="168" rx="38" ry="24" ${S}/>
      ${EYE(176, 134, 5)}${EYE(224, 134, 5)}
      <path d="M 184 174 Q 200 186 216 174" ${SN}/>
    `,
  },
  {
    id: 'fan_unicorn',
    category: 'fantasy',
    difficulty: 'medium',
    name: { ar: 'يونيكورن سحري', fr: 'Licorne magique', en: 'Magic Unicorn' },
    fact: {
      ar: 'اليونيكورن حصان خيالي جميل بقرن ذهبي لامع وشعر بألوان قوس قزح!',
      fr: 'La licorne est un cheval magique avec une jolie corne dorée.',
      en: 'Unicorns are magical horses with a sparkling horn and rainbow mane!',
    },
    numberHints: [
      { x: 200, y: 80, colorIndex: 2 },
      { x: 224, y: 155, colorIndex: 8 },
      { x: 200, y: 174, colorIndex: 6 },
    ],
    svgInner: `
      <polygon points="184,122 200,52 216,122" ${S}/>
      <path d="M 152 130 L 144 88 L 176 116 Z" ${S}/>
      <path d="M 248 130 L 256 88 L 224 116 Z" ${S}/>
      <path d="M 244 150 Q 288 188 268 242 Q 250 220 242 202 Z" ${S}/>
      <path d="M 148 338 L 164 218 L 244 218 L 260 338 Z" ${S}/>
      <circle cx="200" cy="164" r="54" ${S}/>
      <ellipse cx="200" cy="184" rx="34" ry="24" ${S}/>
      ${EYE(178, 152, 5)}${EYE(222, 152, 5)}
      <path d="M 186 190 Q 200 202 214 190" ${SN}/>
    `,
  },
  {
    id: 'fan_crown',
    category: 'fantasy',
    difficulty: 'easy',
    name: { ar: 'تاج الأميرة', fr: 'Couronne royale', en: 'Royal Crown' },
    fact: {
      ar: 'تاج لامع مرصع بالجواهر الملونة في عالم القصص والأميرات!',
      fr: 'Une belle couronne décorée de jolis diamants colorés.',
      en: 'A shining royal crown decorated with big colorful gems!',
    },
    numberHints: [
      { x: 200, y: 226, colorIndex: 2 },
      { x: 200, y: 226, colorIndex: 1 },
      { x: 112, y: 244, colorIndex: 3 },
    ],
    svgInner: `
      <polygon points="74,284 74,142 138,202 200,114 262,202 326,142 326,284" ${S}/>
      <rect x="74" y="276" width="252" height="30" rx="8" ${S}/>
      <circle cx="74" cy="134" r="14" ${S}/><circle cx="200" cy="104" r="16" ${S}/><circle cx="326" cy="134" r="14" ${S}/>
      <circle cx="200" cy="226" r="18" ${S}/><circle cx="122" cy="242" r="14" ${S}/><circle cx="278" cy="242" r="14" ${S}/>
    `,
  },
  {
    id: 'fan_knight',
    category: 'fantasy',
    difficulty: 'medium',
    name: { ar: 'درع وسيف الفارس', fr: 'Bouclier de chevalier', en: 'Knight Shield' },
    fact: {
      ar: 'الفرسان الشجعان في القصص يستخدمون الدروع المزخرفة للدفاع عن الخير!',
      fr: 'Les chevaliers des contes portent des boucliers décorés.',
      en: 'Brave storybook knights carry decorated shields with shining stars!',
    },
    numberHints: [
      { x: 200, y: 200, colorIndex: 3 },
      { x: 200, y: 184, colorIndex: 2 },
    ],
    svgInner: `
      <path d="M 96 86 L 304 86 L 304 202 C 304 274, 200 336, 200 336 C 200 336, 96 274, 96 202 Z" ${S}/>
      <path d="M 122 112 L 278 112 L 278 198 C 278 254, 200 304, 200 304 C 200 304, 122 254, 122 198 Z" ${S}/>
      <polygon points="200,144 214,178 250,180 222,202 232,238 200,218 168,238 178,202 150,180 186,178" ${S}/>
    `,
  },
  {
    id: 'fan_fairy',
    category: 'fantasy',
    difficulty: 'medium',
    name: { ar: 'جنية الفراشات', fr: 'Fée des fleurs', en: 'Garden Fairy' },
    fact: {
      ar: 'تطير الجنية اللطيفة بين الأزهار وتحمل عصا نجمية تنثر البهجة!',
      fr: 'La petite fée vole avec ses ailes brillantes parmi les fleurs.',
      en: 'Garden fairies flutter on butterfly wings spreading sparkles of joy!',
    },
    numberHints: [
      { x: 112, y: 180, colorIndex: 8 },
      { x: 200, y: 256, colorIndex: 6 },
      { x: 200, y: 138, colorIndex: 2 },
    ],
    svgInner: `
      <ellipse cx="132" cy="182" rx="48" ry="30" transform="rotate(-24 132 182)" ${S}/>
      <ellipse cx="268" cy="182" rx="48" ry="30" transform="rotate(24 268 182)" ${S}/>
      <ellipse cx="144" cy="242" rx="38" ry="22" transform="rotate(24 144 242)" ${S}/>
      <ellipse cx="256" cy="242" rx="38" ry="22" transform="rotate(-24 256 242)" ${S}/>
      <polygon points="200,186 154,324 246,324" ${S}/>
      <circle cx="200" cy="140" r="42" ${S}/>
      ${EYE(184, 136, 4)}${EYE(216, 136, 4)}
      <path d="M 188 158 Q 200 168 212 158" ${SN}/>
    `,
  },
  {
    id: 'fan_wizard',
    category: 'fantasy',
    difficulty: 'easy',
    name: { ar: 'قبعة الساحر', fr: 'Chapeau de magicien', en: 'Wizard Hat' },
    fact: {
      ar: 'قبعة مدببة مرصعة بالنجوم والقمر من حكايات السحر والخيال!',
      fr: 'Un chapeau pointu couvert d’étoiles et de lunes magiques.',
      en: 'A pointed wizard hat covered in moons and shining stars!',
    },
    numberHints: [
      { x: 200, y: 196, colorIndex: 6 },
      { x: 200, y: 292, colorIndex: 2 },
    ],
    svgInner: `
      <path d="M 134 274 L 184 74 Q 214 66 238 96 L 266 274 Z" ${S}/>
      <ellipse cx="200" cy="284" rx="126" ry="30" ${S}/>
      <polygon points="200,164 210,190 238,192 216,208 224,234 200,218 176,234 184,208 162,192 190,190" ${S}/>
    `,
  },
  {
    id: 'fan_pirate_ship',
    category: 'fantasy',
    difficulty: 'advanced',
    name: { ar: 'سفينة المغامرين', fr: 'Navire d’aventure', en: 'Adventure Ship' },
    fact: {
      ar: 'تبحر سفينة المغامرين بحثاً عن الجزر المرسومة على الخريطة!',
      fr: 'Le grand navire vogue vers des îles au trésor cachées.',
      en: 'Adventure ships sail across sunny seas following treasure maps!',
    },
    numberHints: [
      { x: 200, y: 175, colorIndex: 2 },
      { x: 200, y: 274, colorIndex: 7 },
      { x: 222, y: 84, colorIndex: 1 },
    ],
    svgInner: `
      <path d="M 30 318 Q 90 302 150 318 T 270 318 T 370 318" ${SN}/>
      <line x1="200" y1="74" x2="200" y2="252" ${SN}/>
      <polygon points="200,76 254,94 200,112" ${S}/>
      <path d="M 118 126 Q 200 144 282 126 L 274 222 Q 200 240 126 222 Z" ${S}/>
      <path d="M 76 248 L 324 248 L 288 308 L 112 308 Z" ${S}/>
      <circle cx="154" cy="276" r="10" ${S}/><circle cx="200" cy="276" r="10" ${S}/><circle cx="246" cy="276" r="10" ${S}/>
    `,
  },
  {
    id: 'fan_mermaid',
    category: 'fantasy',
    difficulty: 'advanced',
    name: { ar: 'حورية البحر', fr: 'Sirène', en: 'Mermaid' },
    fact: {
      ar: 'حورية البحر شخصية خيالية جميلة تسبح مع الأسماك والدلافين في الأعماق!',
      fr: 'La sirène nage avec les dauphins au fond des océans bleus.',
      en: 'Mermaids are gentle ocean friends who swim with dolphins and coral fish!',
    },
    numberHints: [
      { x: 200, y: 256, colorIndex: 4 },
      { x: 200, y: 120, colorIndex: 5 },
      { x: 200, y: 318, colorIndex: 3 },
    ],
    svgInner: `
      <path d="M 152 122 C 138 72, 262 72, 248 122 Q 268 156 244 188 L 156 188 Q 132 156 152 122 Z" ${S}/>
      <circle cx="200" cy="128" r="38" ${S}/>
      ${EYE(184, 124, 4)}${EYE(216, 124, 4)}
      <path d="M 188 144 Q 200 154 212 144" ${SN}/>
      <path d="M 176 168 L 224 168 L 220 218 L 180 218 Z" ${S}/>
      <path d="M 180 218 C 166 266, 180 302, 200 318 C 220 302, 234 266, 220 218 Z" ${S}/>
      <path d="M 200 318 L 154 352 Q 200 338 246 352 Z" ${S}/>
    `,
  },
  {
    id: 'fan_lamp',
    category: 'fantasy',
    difficulty: 'medium',
    name: { ar: 'مصباح الحكايات', fr: 'Lampe merveilleuse', en: 'Magic Lamp' },
    fact: {
      ar: 'مصباح تراثي ذهبي من القصص العربية الجميلة يحقق الأمنيات الطيبة!',
      fr: 'La lampe merveilleuse des contes orientaux brille de mille feux.',
      en: 'A golden storybook lamp from classic tales filled with sparkling wishes!',
    },
    numberHints: [
      { x: 200, y: 244, colorIndex: 2 },
      { x: 184, y: 112, colorIndex: 6 },
    ],
    svgInner: `
      <path d="M 176 166 Q 152 122 194 94 Q 222 76 196 54" ${SN}/>
      <path d="M 254 226 Q 318 214 318 176 Q 294 188 264 202 Z" ${S}/>
      <path d="M 122 222 Q 74 202 74 236 Q 74 266 122 256" ${SN}/>
      <ellipse cx="196" cy="236" rx="74" ry="44" ${S}/>
      <path d="M 164 276 L 228 276 L 244 312 L 148 312 Z" ${S}/>
      <polygon points="184,186 208,186 196,162" ${S}/>
    `,
  },

  // ==========================================
  // 15. DAILY LIFE (10 pages)
  // ==========================================
  {
    id: 'daily_house',
    category: 'daily_life',
    difficulty: 'easy',
    name: { ar: 'منزل دافئ', fr: 'Maison chaleureuse', en: 'Cozy House' },
    fact: {
      ar: 'البيت الدافئ يجمعنا مع عائلتنا وفيه باب ونوافذ تدخل منها الشمس!',
      fr: 'La maison réunit toute la famille avec son toit et ses fenêtres.',
      en: 'A cozy home keeps our family warm with sunny windows and a bright door!',
    },
    numberHints: [
      { x: 200, y: 132, colorIndex: 1 },
      { x: 200, y: 240, colorIndex: 2 },
      { x: 200, y: 310, colorIndex: 7 },
    ],
    svgInner: `
      ${GROUND}
      <rect x="256" y="88" width="32" height="74" ${S}/>
      <rect x="92" y="184" width="216" height="168" ${S}/>
      <polygon points="68,184 200,78 332,184" ${S}/>
      <rect x="172" y="256" width="56" height="96" ${S}/>
      <rect x="116" y="212" width="40" height="40" rx="4" ${S}/>
      <rect x="244" y="212" width="40" height="40" rx="4" ${S}/>
      <circle cx="216" cy="306" r="5" fill="#111827"/>
    `,
  },
  {
    id: 'daily_backpack',
    category: 'daily_life',
    difficulty: 'easy',
    name: { ar: 'حقيبة المدرسة', fr: 'Cartable d’école', en: 'School Backpack' },
    fact: {
      ar: 'نرتب في حقيبة المدرسة الكتب والألوان ودفتر الرسم كل يوم!',
      fr: 'Dans le cartable, on range les cahiers et les crayons de couleur.',
      en: 'School backpacks neatly carry our notebooks, pencils, and crayons!',
    },
    numberHints: [
      { x: 200, y: 170, colorIndex: 3 },
      { x: 200, y: 266, colorIndex: 5 },
    ],
    svgInner: `
      <path d="M 164 108 A 36 36 0 0 1 236 108" ${SN}/>
      <rect x="104" y="108" width="192" height="222" rx="46" ${S}/>
      <path d="M 104 176 Q 200 202 296 176" ${SN}/>
      <rect x="134" y="226" width="132" height="78" rx="18" ${S}/>
      <line x1="154" y1="248" x2="246" y2="248" ${SN}/>
    `,
  },
  {
    id: 'daily_teddy',
    category: 'daily_life',
    difficulty: 'easy',
    name: { ar: 'دمية الدب', fr: 'Ours en peluche', en: 'Teddy Bear' },
    fact: {
      ar: 'دب الألعاب الناعم رفيق مفضل للأطفال في أوقات اللعب والنوم!',
      fr: 'L’ours en peluche tout doux est le meilleur compagnon de jeu.',
      en: 'Soft, cuddly teddy bears are favorite bedtime and playtime buddies!',
    },
    numberHints: [
      { x: 200, y: 145, colorIndex: 7 },
      { x: 200, y: 270, colorIndex: 7 },
      { x: 200, y: 222, colorIndex: 1 },
    ],
    svgInner: `
      <circle cx="136" cy="98" r="26" ${S}/><circle cx="264" cy="98" r="26" ${S}/>
      <ellipse cx="200" cy="268" rx="68" ry="64" ${S}/>
      <ellipse cx="200" cy="272" rx="36" ry="38" ${S}/>
      <circle cx="132" cy="244" r="24" ${S}/><circle cx="268" cy="244" r="24" ${S}/>
      <circle cx="152" cy="328" r="26" ${S}/><circle cx="248" cy="328" r="26" ${S}/>
      <circle cx="200" cy="148" r="58" ${S}/>
      <ellipse cx="200" cy="168" rx="28" ry="22" ${S}/>
      ${EYE(176, 134, 5)}${EYE(224, 134, 5)}
      <ellipse cx="200" cy="160" rx="10" ry="7" fill="#111827"/>
      <polygon points="174,212 200,224 174,236" ${S}/><polygon points="226,212 200,224 226,236" ${S}/>
    `,
  },
  {
    id: 'daily_tshirt',
    category: 'daily_life',
    difficulty: 'easy',
    name: { ar: 'قميص ملون', fr: 'T-shirt décoré', en: 'Sunny T-Shirt' },
    fact: {
      ar: 'نرتدي الملابس القطنية المريحة لنلعب ونتحرك بحرية ونشاط!',
      fr: 'Un joli t-shirt en coton confortable pour jouer toute la journée.',
      en: 'Comfy cotton t-shirts let us run, stretch, and color all day long!',
    },
    numberHints: [
      { x: 200, y: 215, colorIndex: 3 },
      { x: 200, y: 200, colorIndex: 2 },
    ],
    svgInner: `
      <path d="M 146 92 Q 200 132 254 92 L 334 128 L 306 196 L 266 176 L 266 324 L 134 324 L 134 176 L 94 196 L 66 128 Z" ${S}/>
      <polygon points="200,154 214,186 248,188 222,210 230,244 200,224 170,244 178,210 152,188 186,186" ${S}/>
    `,
  },
  {
    id: 'daily_cake',
    category: 'daily_life',
    difficulty: 'easy',
    name: { ar: 'كعكة الاحتفال', fr: 'Gâteau d’anniversaire', en: 'Birthday Cake' },
    fact: {
      ar: 'نتشارك الكعكة اللذيذة مع العائلة والأصدقاء في المناسبات السعيدة!',
      fr: 'On partage un bon gâteau avec sa famille pour fêter les bons moments.',
      en: 'Birthday cakes with bright candles celebrate happy days with loved ones!',
    },
    numberHints: [
      { x: 200, y: 274, colorIndex: 8 },
      { x: 200, y: 196, colorIndex: 2 },
      { x: 200, y: 84, colorIndex: 5 },
    ],
    svgInner: `
      <ellipse cx="200" cy="332" rx="132" ry="18" ${S}/>
      <rect x="94" y="232" width="212" height="96" rx="16" ${S}/>
      <rect x="132" y="156" width="136" height="76" rx="14" ${S}/>
      <path d="M 132 184 Q 154 206 176 184 T 222 184 T 268 184" ${SN}/>
      <rect x="190" y="102" width="20" height="54" rx="4" ${S}/>
      <path d="M 200 60 Q 222 86 200 102 Q 178 86 200 60 Z" ${S}/>
    `,
  },
  {
    id: 'daily_chair',
    category: 'daily_life',
    difficulty: 'medium',
    name: { ar: 'أريكة ومصباح', fr: 'Fauteuil et lampe', en: 'Cozy Chair & Lamp' },
    fact: {
      ar: 'مكان مريح للقراءة والرسم والاستماع إلى القصص قبل النوم!',
      fr: 'Un coin douillet pour lire et écouter de belles histoires.',
      en: 'A cozy reading chair and warm lamp are great for storytime!',
    },
    numberHints: [
      { x: 146, y: 214, colorIndex: 3 },
      { x: 292, y: 132, colorIndex: 2 },
    ],
    svgInner: `
      ${GROUND}
      <line x1="292" y1="164" x2="292" y2="348" ${SN}/><line x1="264" y1="348" x2="320" y2="348" ${SN}/>
      <polygon points="256,164 328,164 312,102 272,102" ${S}/>
      <rect x="76" y="164" width="144" height="122" rx="26" ${S}/>
      <rect x="64" y="232" width="168" height="72" rx="18" ${S}/>
      <rect x="86" y="304" width="22" height="44" ${S}/><rect x="188" y="304" width="22" height="44" ${S}/>
    `,
  },
  {
    id: 'daily_soccer',
    category: 'daily_life',
    difficulty: 'medium',
    name: { ar: 'كرة القدم', fr: 'Ballon de foot', en: 'Soccer Ball' },
    fact: {
      ar: 'اللعب بالكرة في الحديقة ينمّي التعاون والصداقة واللياقة البدنية!',
      fr: 'Jouer au ballon développe l’esprit d’équipe et la forme physique.',
      en: 'Playing soccer outdoors builds teamwork, energy, and new friendships!',
    },
    numberHints: [
      { x: 200, y: 200, colorIndex: 6 },
      { x: 200, y: 120, colorIndex: 2 },
    ],
    svgInner: `
      <circle cx="200" cy="200" r="118" ${S}/>
      <polygon points="200,154 244,186 228,238 172,238 156,186" ${S}/>
      <line x1="200" y1="154" x2="200" y2="82" ${SN}/>
      <line x1="244" y1="186" x2="312" y2="164" ${SN}/>
      <line x1="228" y1="238" x2="274" y2="294" ${SN}/>
      <line x1="172" y1="238" x2="126" y2="294" ${SN}/>
      <line x1="156" y1="186" x2="88" y2="164" ${SN}/>
    `,
  },
  {
    id: 'daily_teapot',
    category: 'daily_life',
    difficulty: 'easy',
    name: { ar: 'إبريق الشاي', fr: 'Théière', en: 'Cozy Teapot' },
    fact: {
      ar: 'إبريق جميل لتحضير المشروبات الدافئة في تجمعات الأسرة!',
      fr: 'Une jolie théière pour partager un goûter en famille.',
      en: 'A rounded teapot for sharing warm tea and cookies with family!',
    },
    numberHints: [
      { x: 200, y: 224, colorIndex: 8 },
      { x: 200, y: 130, colorIndex: 2 },
    ],
    svgInner: `
      <path d="M 122 194 L 68 154 L 84 134 L 136 172" ${S}/>
      <path d="M 278 176 C 328 176, 328 264, 276 264" ${SN}/>
      <ellipse cx="200" cy="226" rx="86" ry="74" ${S}/>
      <path d="M 146 164 Q 200 122 254 164 Z" ${S}/>
      <circle cx="200" cy="116" r="14" ${S}/>
    `,
  },
  {
    id: 'daily_umbrella',
    category: 'daily_life',
    difficulty: 'easy',
    name: { ar: 'مظلة المطر', fr: 'Parapluie', en: 'Rain Umbrella' },
    fact: {
      ar: 'تحمينا المظلة الملونة من قطرات المطر في أيام الشتاء المنعشة!',
      fr: 'Le parapluie coloré protège de la pluie pendant les jours gris.',
      en: 'A colorful umbrella keeps us dry and cheerful on rainy days!',
    },
    numberHints: [
      { x: 120, y: 150, colorIndex: 1 },
      { x: 200, y: 150, colorIndex: 2 },
      { x: 280, y: 150, colorIndex: 3 },
    ],
    svgInner: `
      <line x1="200" y1="68" x2="200" y2="306" ${SN}/>
      <path d="M 200 306 Q 200 342 174 342 Q 154 342 154 318" ${SN}/>
      <path d="M 64 196 C 64 108, 336 108, 336 196 Q 294 178 268 196 Q 232 178 200 196 Q 168 178 132 196 Q 106 178 64 196 Z" ${S}/>
      <path d="M 200 108 Q 148 138 132 196" ${SN}/><path d="M 200 108 Q 252 138 268 196" ${SN}/>
    `,
  },
  {
    id: 'daily_book',
    category: 'daily_life',
    difficulty: 'easy',
    name: { ar: 'كتاب القصص', fr: 'Livre d’histoires', en: 'Storybook' },
    fact: {
      ar: 'الكتاب يفتح لنا أبواب المعرفة والخيال والمغامرات الممتعة!',
      fr: 'Un livre ouvert nous emmène dans des aventures merveilleuses.',
      en: 'Opening a book takes us on magical adventures filled with new ideas!',
    },
    numberHints: [
      { x: 136, y: 200, colorIndex: 2 },
      { x: 264, y: 200, colorIndex: 3 },
      { x: 200, y: 312, colorIndex: 1 },
    ],
    svgInner: `
      <path d="M 64 126 Q 132 104 200 132 Q 268 104 336 126 L 336 296 Q 268 274 200 302 Q 132 274 64 296 Z" ${S}/>
      <line x1="200" y1="132" x2="200" y2="302" ${SN}/>
      <line x1="94" y1="176" x2="174" y2="176" ${SN}/><line x1="94" y1="212" x2="174" y2="212" ${SN}/><line x1="94" y1="248" x2="162" y2="248" ${SN}/>
      <polygon points="268,166 278,192 306,194 284,210 292,236 268,220 244,236 252,210 230,194 258,192" ${S}/>
    `,
  },
];
