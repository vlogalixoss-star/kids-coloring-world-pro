import { ColoringPage } from '../types/app';

const S = 'stroke="#111827" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF"';
const SN = 'stroke="#111827" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"';
const EYE = (cx: number, cy: number, r = 6) =>
  `<circle cx="${cx}" cy="${cy}" r="${r + 4}" ${S}/><circle cx="${cx}" cy="${cy}" r="${r - 1}" fill="#111827"/>`;
const GROUND = `<path d="M 30 355 Q 200 342 370 355" ${SN}/>`;

export const PAGES_PART_2: ColoringPage[] = [
  // ==========================================
  // 6. VEGETABLES (10 pages)
  // ==========================================
  {
    id: 'veg_carrot',
    category: 'vegetables',
    difficulty: 'easy',
    name: { ar: 'جزرة', fr: 'Carotte', en: 'Carrot' },
    fact: {
      ar: 'الجزر البرتقالي اللذيذ يقوي النظر ويجعل عيوننا تلمع!',
      fr: 'La carotte orange aide à garder de très bons yeux.',
      en: 'Crunchy orange carrots are great for helping our eyes see clearly!',
    },
    numberHints: [
      { x: 200, y: 210, colorIndex: 5 },
      { x: 200, y: 85, colorIndex: 4 },
    ],
    svgInner: `
      <path d="M 186 126 Q 152 66 174 58 Q 194 86 196 124 Z" ${S}/>
      <path d="M 200 124 Q 200 54 218 58 Q 214 96 206 124 Z" ${S}/>
      <path d="M 212 126 Q 248 68 232 60 Q 212 86 206 124 Z" ${S}/>
      <path d="M 142 132 C 142 114, 258 114, 258 132 C 258 192, 224 342, 200 346 C 176 342, 142 192, 142 132 Z" ${S}/>
      <line x1="154" y1="186" x2="184" y2="186" ${SN}/>
      <line x1="216" y1="226" x2="242" y2="226" ${SN}/>
      <line x1="170" y1="274" x2="196" y2="274" ${SN}/>
    `,
  },
  {
    id: 'veg_tomato',
    category: 'vegetables',
    difficulty: 'easy',
    name: { ar: 'طماطم', fr: 'Tomate', en: 'Tomato' },
    fact: {
      ar: 'الطماطم الحمراء تنضج في ضوء الشمس وتمنح السلطات طعماً رائعاً.',
      fr: 'La tomate rouge pousse au soleil et rend les salades délicieuses.',
      en: 'Juicy red tomatoes ripen in warm sunshine and make tasty sauces!',
    },
    numberHints: [
      { x: 200, y: 230, colorIndex: 1 },
      { x: 200, y: 120, colorIndex: 4 },
    ],
    svgInner: `
      <ellipse cx="200" cy="226" rx="112" ry="96" ${S}/>
      <path d="M 144 134 L 176 116 L 194 84 L 208 84 L 224 116 L 256 134 L 224 148 L 200 136 L 176 148 Z" ${S}/>
      ${EYE(168, 218)}${EYE(232, 218)}
      <path d="M 182 252 Q 200 270 218 252" ${SN}/>
    `,
  },
  {
    id: 'veg_potato',
    category: 'vegetables',
    difficulty: 'easy',
    name: { ar: 'بطاطس', fr: 'Pomme de terre', en: 'Potato' },
    fact: {
      ar: 'تنمو البطاطس تحت التربة الدافئة وتمدنا بالطاقة طوال اليوم!',
      fr: 'La pomme de terre pousse sous la terre et nous donne de l’énergie.',
      en: 'Potatoes grow cozy underground in the soil and give us healthy energy!',
    },
    numberHints: [
      { x: 200, y: 200, colorIndex: 7 },
    ],
    svgInner: `
      <path d="M 112 184 C 110 116, 210 94, 266 124 C 314 150, 314 246, 256 286 C 194 328, 114 274, 112 184 Z" ${S}/>
      <circle cx="152" cy="158" r="8" ${S}/><circle cx="256" cy="242" r="9" ${S}/>
      ${EYE(174, 198)}${EYE(226, 198)}
      <path d="M 184 232 Q 200 248 216 232" ${SN}/>
    `,
  },
  {
    id: 'veg_cucumber',
    category: 'vegetables',
    difficulty: 'easy',
    name: { ar: 'خيار', fr: 'Concombre', en: 'Cucumber' },
    fact: {
      ar: 'الخيار الأخضر منعش ومقرمش ومليء بالماء المفيد للجسم!',
      fr: 'Le concombre vert est très croquant et plein d’eau fraîche.',
      en: 'Cool green cucumbers are crunchy, refreshing, and mostly made of water!',
    },
    numberHints: [
      { x: 200, y: 200, colorIndex: 4 },
      { x: 108, y: 185, colorIndex: 2 },
    ],
    svgInner: `
      <path d="M 96 226 C 84 186, 134 152, 206 142 C 276 132, 314 158, 310 198 C 306 238, 254 264, 184 268 C 128 272, 106 254, 96 226 Z" ${S}/>
      <path d="M 96 210 Q 74 202 72 186 Q 88 186 98 196" ${S}/>
      <circle cx="144" cy="194" r="6" ${S}/><circle cx="186" cy="226" r="6" ${S}/><circle cx="242" cy="184" r="6" ${S}/>
      <circle cx="272" cy="214" r="6" ${S}/>
    `,
  },
  {
    id: 'veg_pepper',
    category: 'vegetables',
    difficulty: 'medium',
    name: { ar: 'فلفل حلو', fr: 'Poivron', en: 'Bell Pepper' },
    fact: {
      ar: 'يأتي الفلفل الحلو بألوان رائعة: الأحمر والأصفر والأخضر والبرتقالي!',
      fr: 'Le poivron existe en rouge, jaune, vert et orange !',
      en: 'Bell peppers grow in rainbow colors like red, yellow, orange, and green!',
    },
    numberHints: [
      { x: 200, y: 225, colorIndex: 1 },
      { x: 200, y: 92, colorIndex: 4 },
    ],
    svgInner: `
      <path d="M 188 134 Q 186 78 214 68 L 222 86 Q 204 94 206 134 Z" ${S}/>
      <path d="M 148 136 C 110 136, 98 196, 112 268 C 122 316, 152 332, 174 322 C 190 336, 210 336, 226 322 C 248 332, 278 316, 288 268 C 302 196, 290 136, 252 136 C 232 136, 216 146, 200 146 C 184 146, 168 136, 148 136 Z" ${S}/>
      <path d="M 164 142 Q 154 232 174 322" ${SN}/>
      <path d="M 236 142 Q 246 232 226 322" ${SN}/>
    `,
  },
  {
    id: 'veg_broccoli',
    category: 'vegetables',
    difficulty: 'medium',
    name: { ar: 'بروكلي', fr: 'Brocoli', en: 'Broccoli' },
    fact: {
      ar: 'يشبه البروكلي شجرة صغيرة خضراء وهو غني جداً بالفيتامينات!',
      fr: 'Le brocoli ressemble à un petit arbre vert plein de vitamines.',
      en: 'Broccoli looks just like a tiny green tree and is packed with vitamins!',
    },
    numberHints: [
      { x: 200, y: 145, colorIndex: 4 },
      { x: 200, y: 278, colorIndex: 2 },
    ],
    svgInner: `
      <path d="M 168 206 L 154 328 Q 200 342 246 328 L 232 206 Z" ${S}/>
      <path d="M 110 198 C 76 176, 84 114, 134 114 C 142 66, 212 62, 226 102 C 266 78, 314 118, 292 168 C 316 196, 280 232, 240 218 C 216 234, 184 234, 160 218 C 122 232, 92 214, 110 198 Z" ${S}/>
      ${EYE(184, 266, 5)}${EYE(216, 266, 5)}
      <path d="M 190 288 Q 200 298 210 288" ${SN}/>
    `,
  },
  {
    id: 'veg_corn',
    category: 'vegetables',
    difficulty: 'medium',
    name: { ar: 'ذرة', fr: 'Maïs', en: 'Sweet Corn' },
    fact: {
      ar: 'كوز الذرة الذهبي مغطى بأوراق خضراء ويُصنع منه الفشار اللذيذ!',
      fr: 'L’épi de maïs doré permet aussi de faire de délicieux pop-corns.',
      en: 'Golden sweet corn grows wrapped in green husks and makes yummy popcorn!',
    },
    numberHints: [
      { x: 200, y: 155, colorIndex: 2 },
      { x: 140, y: 270, colorIndex: 4 },
      { x: 260, y: 270, colorIndex: 4 },
    ],
    svgInner: `
      <ellipse cx="200" cy="186" rx="54" ry="116" ${S}/>
      <line x1="176" y1="84" x2="176" y2="256" ${SN}/><line x1="200" y1="70" x2="200" y2="256" ${SN}/><line x1="224" y1="84" x2="224" y2="256" ${SN}/>
      <line x1="152" y1="130" x2="248" y2="130" ${SN}/><line x1="146" y1="168" x2="254" y2="168" ${SN}/><line x1="148" y1="206" x2="252" y2="206" ${SN}/>
      <path d="M 194 338 Q 102 318 112 184 Q 156 238 194 338 Z" ${S}/>
      <path d="M 206 338 Q 298 318 288 184 Q 244 238 206 338 Z" ${S}/>
    `,
  },
  {
    id: 'veg_eggplant',
    category: 'vegetables',
    difficulty: 'easy',
    name: { ar: 'باذنجان', fr: 'Aubergine', en: 'Eggplant' },
    fact: {
      ar: 'للباذنجان لون بنفسجي داكن جميل وغطاء أخضر يشبه القبعة!',
      fr: 'L’aubergine a une jolie couleur violette et un chapeau vert.',
      en: 'Eggplants have shiny purple skin and wear a cute little green leaf hat!',
    },
    numberHints: [
      { x: 200, y: 235, colorIndex: 6 },
      { x: 200, y: 120, colorIndex: 4 },
    ],
    svgInner: `
      <path d="M 196 106 Q 200 66 218 68 L 214 106 Z" ${S}/>
      <path d="M 164 128 C 148 164, 126 236, 146 294 C 166 346, 242 348, 262 292 C 280 240, 250 162, 236 128 Z" ${S}/>
      <path d="M 152 134 L 180 106 L 200 116 L 220 106 L 248 134 L 224 148 L 200 134 L 176 148 Z" ${S}/>
      ${EYE(176, 226)}${EYE(224, 226)}
      <path d="M 186 258 Q 200 272 214 258" ${SN}/>
    `,
  },
  {
    id: 'veg_pumpkin',
    category: 'vegetables',
    difficulty: 'medium',
    name: { ar: 'قرع (يقطين)', fr: 'Citrouille', en: 'Pumpkin' },
    fact: {
      ar: 'اليقطين البرتقالي كبير ومستدير ونصنع منه حساءً دافئاً في الخريف!',
      fr: 'La citrouille est toute ronde et fait de délicieuses soupes d’automne.',
      en: 'Pumpkins grow big and round on vines and make cozy autumn soup!',
    },
    numberHints: [
      { x: 200, y: 230, colorIndex: 5 },
      { x: 130, y: 230, colorIndex: 5 },
      { x: 200, y: 102, colorIndex: 4 },
    ],
    svgInner: `
      <path d="M 184 144 Q 182 86 214 78 L 222 98 Q 204 104 212 144 Z" ${S}/>
      <ellipse cx="144" cy="234" rx="58" ry="86" ${S}/>
      <ellipse cx="256" cy="234" rx="58" ry="86" ${S}/>
      <ellipse cx="200" cy="234" rx="54" ry="92" ${S}/>
      ${EYE(176, 222)}${EYE(224, 222)}
      <path d="M 182 254 Q 200 272 218 254" ${SN}/>
    `,
  },
  {
    id: 'veg_onion',
    category: 'vegetables',
    difficulty: 'easy',
    name: { ar: 'بصل', fr: 'Oignon', en: 'Onion' },
    fact: {
      ar: 'للبصل طبقات دائرية متراصة مثل القميص الدافئ ويضيف نكهة رائعة للطعام!',
      fr: 'L’oignon a plein de couches superposées qui donnent du goût aux plats.',
      en: 'Onions have cozy layers stacked inside and make meals taste delicious!',
    },
    numberHints: [
      { x: 200, y: 230, colorIndex: 6 },
      { x: 200, y: 92, colorIndex: 4 },
    ],
    svgInner: `
      <path d="M 192 128 Q 180 70 198 62 Q 204 96 204 128 Z" ${S}/>
      <path d="M 206 128 Q 218 72 232 80 Q 218 106 212 128 Z" ${S}/>
      <path d="M 200 124 C 154 148, 108 186, 114 252 C 120 314, 160 338, 200 338 C 240 338, 280 314, 286 252 C 292 186, 246 148, 200 124 Z" ${S}/>
      <path d="M 176 148 Q 154 228 176 324" ${SN}/><path d="M 224 148 Q 246 228 224 324" ${SN}/>
    `,
  },

  // ==========================================
  // 7. TRANSPORT (10 pages)
  // ==========================================
  {
    id: 'trans_car',
    category: 'transport',
    difficulty: 'easy',
    name: { ar: 'سيارة سباق', fr: 'Voiture', en: 'Car' },
    fact: {
      ar: 'السيارة تسير على أربع عجلات وتأخذنا في رحلات ممتعة مع العائلة!',
      fr: 'La voiture roule sur quatre roues pour partir en voyage.',
      en: 'Cars roll smoothly on four wheels and take us on fun family trips!',
    },
    numberHints: [
      { x: 200, y: 215, colorIndex: 1 },
      { x: 168, y: 158, colorIndex: 3 },
      { x: 120, y: 274, colorIndex: 6 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 110 194 L 146 130 L 258 130 L 296 194 Z" ${S}/>
      <rect x="64" y="192" width="272" height="78" rx="22" ${S}/>
      <polygon points="124,186 152,142 194,142 194,186" ${S}/>
      <polygon points="208,142 250,142 278,186 208,186" ${S}/>
      <circle cx="122" cy="274" r="36" ${S}/><circle cx="122" cy="274" r="16" ${S}/>
      <circle cx="278" cy="274" r="36" ${S}/><circle cx="278" cy="274" r="16" ${S}/>
      <rect x="68" y="216" width="18" height="16" rx="4" ${S}/>
    `,
  },
  {
    id: 'trans_firetruck',
    category: 'transport',
    difficulty: 'medium',
    name: { ar: 'شاحنة إطفاء', fr: 'Camion de pompiers', en: 'Fire Truck' },
    fact: {
      ar: 'تسرع شاحنة الإطفاء الحمراء بسلّمها الطويل لمساعدة الناس وإطفاء الحرائق!',
      fr: 'Le camion de pompiers rouge fonce avec sa grande échelle pour sauver.',
      en: 'Bright red fire trucks carry long ladders and water hoses to help people!',
    },
    numberHints: [
      { x: 168, y: 215, colorIndex: 1 },
      { x: 294, y: 184, colorIndex: 3 },
      { x: 294, y: 120, colorIndex: 2 },
    ],
    svgInner: `
      ${GROUND}
      <rect x="282" y="114" width="24" height="22" rx="8" ${S}/>
      <path d="M 58 170 L 244 170 L 244 268 L 58 268 Z" ${S}/>
      <path d="M 244 136 L 316 136 L 344 198 L 344 268 L 244 268 Z" ${S}/>
      <polygon points="256,152 308,152 326,198 256,198" ${S}/>
      <rect x="74" y="138" width="154" height="22" rx="4" ${S}/>
      <line x1="104" y1="138" x2="104" y2="160" ${SN}/><line x1="134" y1="138" x2="134" y2="160" ${SN}/>
      <line x1="164" y1="138" x2="164" y2="160" ${SN}/><line x1="194" y1="138" x2="194" y2="160" ${SN}/>
      <circle cx="114" cy="274" r="34" ${S}/><circle cx="114" cy="274" r="14" ${S}/>
      <circle cx="290" cy="274" r="34" ${S}/><circle cx="290" cy="274" r="14" ${S}/>
    `,
  },
  {
    id: 'trans_airplane',
    category: 'transport',
    difficulty: 'easy',
    name: { ar: 'طائرة', fr: 'Avion', en: 'Airplane' },
    fact: {
      ar: 'تحلّق الطائرة فوق السحب البيضاء وتنقل المسافرين بين البلدان بسرعة!',
      fr: 'L’avion vole haut au-dessus des nuages pour voyager partout.',
      en: 'Airplanes soar high above fluffy white clouds to carry travelers far away!',
    },
    numberHints: [
      { x: 200, y: 196, colorIndex: 3 },
      { x: 185, y: 268, colorIndex: 1 },
      { x: 84, y: 130, colorIndex: 1 },
    ],
    svgInner: `
      <path d="M 164 166 L 214 96 L 244 96 L 218 166 Z" ${S}/>
      <path d="M 64 176 L 94 114 L 122 114 L 106 176 Z" ${S}/>
      <path d="M 64 204 C 64 174, 240 166, 308 176 C 344 182, 356 204, 340 220 C 314 234, 90 232, 64 204 Z" ${S}/>
      <path d="M 158 222 L 204 294 L 236 294 L 212 222 Z" ${S}/>
      <path d="M 278 182 L 322 182 L 332 204 L 278 204 Z" ${S}/>
      <circle cx="152" cy="198" r="10" ${S}/><circle cx="188" cy="198" r="10" ${S}/><circle cx="224" cy="198" r="10" ${S}/>
    `,
  },
  {
    id: 'trans_train',
    category: 'transport',
    difficulty: 'medium',
    name: { ar: 'قطار بخاري', fr: 'Train', en: 'Train' },
    fact: {
      ar: 'يسير القطار على السكة الحديدية ويطلق صافرة مرحة: توت توت!',
      fr: 'Le train roule sur les rails en faisant tchou-tchou !',
      en: 'Steam trains chug along iron tracks blowing puffy clouds and going choo-choo!',
    },
    numberHints: [
      { x: 156, y: 214, colorIndex: 1 },
      { x: 280, y: 196, colorIndex: 3 },
      { x: 112, y: 120, colorIndex: 2 },
    ],
    svgInner: `
      <line x1="30" y1="322" x2="370" y2="322" ${SN}/>
      <circle cx="102" cy="84" r="18" ${S}/><circle cx="136" cy="64" r="24" ${S}/>
      <rect x="94" y="114" width="26" height="52" rx="4" ${S}/>
      <rect x="234" y="128" width="96" height="148" rx="8" ${S}/>
      <rect x="224" y="112" width="116" height="20" rx="6" ${S}/>
      <rect x="252" y="152" width="58" height="46" rx="6" ${S}/>
      <rect x="74" y="166" width="160" height="110" rx="14" ${S}/>
      <polygon points="74,244 48,278 74,278" ${S}/>
      <circle cx="114" cy="284" r="32" ${S}/><circle cx="114" cy="284" r="12" ${S}/>
      <circle cx="192" cy="284" r="32" ${S}/><circle cx="192" cy="284" r="12" ${S}/>
      <circle cx="282" cy="280" r="36" ${S}/><circle cx="282" cy="280" r="14" ${S}/>
    `,
  },
  {
    id: 'trans_boat',
    category: 'transport',
    difficulty: 'easy',
    name: { ar: 'قارب شراعي', fr: 'Voilier', en: 'Sailboat' },
    fact: {
      ar: 'يدفع الهواء أشرعة القارب الجميل ليبحر فوق أمواج البحر الزرقاء!',
      fr: 'Le vent gonfle les voiles du bateau pour le faire avancer sur la mer.',
      en: 'Wind fills the big sails to push sailboats smoothly across the waves!',
    },
    numberHints: [
      { x: 162, y: 170, colorIndex: 1 },
      { x: 236, y: 185, colorIndex: 2 },
      { x: 200, y: 278, colorIndex: 7 },
    ],
    svgInner: `
      <path d="M 30 318 Q 90 300 150 318 T 270 318 T 370 318" ${SN}/>
      <line x1="200" y1="68" x2="200" y2="256" ${SN}/>
      <polygon points="200,66 238,80 200,94" ${S}/>
      <polygon points="192,98 192,238 98,238" ${S}/>
      <polygon points="208,116 208,238 292,238" ${S}/>
      <polygon points="74,254 326,254 288,308 112,308" ${S}/>
      <circle cx="154" cy="280" r="10" ${S}/><circle cx="200" cy="280" r="10" ${S}/><circle cx="246" cy="280" r="10" ${S}/>
    `,
  },
  {
    id: 'trans_helicopter',
    category: 'transport',
    difficulty: 'medium',
    name: { ar: 'مروحية', fr: 'Hélicoptère', en: 'Helicopter' },
    fact: {
      ar: 'تستطيع المروحية الإقلاع والهبوط عمودياً بفضل مروحتها السريعة!',
      fr: 'L’hélicoptère décolle tout droit grâce à ses grandes pales.',
      en: 'Helicopters spin their big top blades to lift straight up into the sky!',
    },
    numberHints: [
      { x: 160, y: 200, colorIndex: 5 },
      { x: 132, y: 174, colorIndex: 3 },
      { x: 200, y: 92, colorIndex: 2 },
    ],
    svgInner: `
      <line x1="184" y1="98" x2="184" y2="142" ${SN}/>
      <rect x="64" y="88" width="240" height="16" rx="8" ${S}/>
      <path d="M 116 266 L 116 296 M 224 266 L 224 296 M 88 296 L 256 296" ${SN}/>
      <rect x="236" y="182" width="96" height="24" rx="10" ${S}/>
      <circle cx="332" cy="194" r="24" ${S}/>
      <ellipse cx="176" cy="204" rx="84" ry="62" ${S}/>
      <path d="M 102 186 C 102 156, 146 146, 174 146 L 174 202 L 96 202 Z" ${S}/>
    `,
  },
  {
    id: 'trans_bus',
    category: 'transport',
    difficulty: 'easy',
    name: { ar: 'حافلة مدرسية', fr: 'Bus scolaire', en: 'School Bus' },
    fact: {
      ar: 'الحافلة المدرسية الصفراء تنقل الأطفال كل صباح إلى المدرسة بأمان!',
      fr: 'Le bus jaune emmène les enfants à l’école chaque matin.',
      en: 'Bright yellow school buses carry kids safely to school with their friends!',
    },
    numberHints: [
      { x: 200, y: 225, colorIndex: 2 },
      { x: 108, y: 170, colorIndex: 3 },
      { x: 112, y: 274, colorIndex: 6 },
    ],
    svgInner: `
      ${GROUND}
      <rect x="52" y="128" width="288" height="142" rx="20" ${S}/>
      <rect x="76" y="148" width="54" height="48" rx="8" ${S}/>
      <rect x="144" y="148" width="54" height="48" rx="8" ${S}/>
      <rect x="212" y="148" width="54" height="48" rx="8" ${S}/>
      <rect x="280" y="148" width="44" height="66" rx="8" ${S}/>
      <line x1="52" y1="220" x2="340" y2="220" ${SN}/>
      <circle cx="116" cy="274" r="34" ${S}/><circle cx="116" cy="274" r="14" ${S}/>
      <circle cx="276" cy="274" r="34" ${S}/><circle cx="276" cy="274" r="14" ${S}/>
    `,
  },
  {
    id: 'trans_bicycle',
    category: 'transport',
    difficulty: 'medium',
    name: { ar: 'دراجة هوائية', fr: 'Vélo', en: 'Bicycle' },
    fact: {
      ar: 'ركوب الدراجة رياضة ممتعة وصديقة للبيئة وتقوي عضلات الساقين!',
      fr: 'Faire du vélo est un sport amusant qui respecte la nature.',
      en: 'Riding a bicycle is fun exercise and keeps our air clean!',
    },
    numberHints: [
      { x: 110, y: 255, colorIndex: 3 },
      { x: 290, y: 255, colorIndex: 3 },
      { x: 152, y: 148, colorIndex: 1 },
    ],
    svgInner: `
      ${GROUND}
      <circle cx="110" cy="256" r="56" ${S}/><circle cx="110" cy="256" r="36" ${S}/>
      <circle cx="290" cy="256" r="56" ${S}/><circle cx="290" cy="256" r="36" ${S}/>
      <path d="M 110 256 L 176 172 L 266 172 L 204 256 Z" ${SN}/>
      <line x1="204" y1="256" x2="162" y2="144" ${SN}/>
      <line x1="290" y1="256" x2="254" y2="132" ${SN}/>
      <path d="M 244 132 L 284 132 Q 294 146 280 152" ${SN}/>
      <ellipse cx="158" cy="142" rx="26" ry="10" ${S}/>
      <circle cx="204" cy="256" r="18" ${S}/>
    `,
  },
  {
    id: 'trans_submarine',
    category: 'transport',
    difficulty: 'medium',
    name: { ar: 'غواصة', fr: 'Sous-marin', en: 'Submarine' },
    fact: {
      ar: 'تغوص الغواصة في أعماق المحيط لتساعد العلماء على اكتشاف الأسماك!',
      fr: 'Le sous-marin plonge sous l’océan pour explorer les fonds marins.',
      en: 'Submarines dive deep underwater so explorers can watch sea creatures!',
    },
    numberHints: [
      { x: 200, y: 225, colorIndex: 2 },
      { x: 200, y: 140, colorIndex: 5 },
      { x: 145, y: 225, colorIndex: 3 },
    ],
    svgInner: `
      <circle cx="76" cy="136" r="12" ${S}/><circle cx="62" cy="96" r="8" ${S}/>
      <path d="M 186 128 L 186 84 L 222 84" ${SN}/>
      <rect x="148" y="128" width="96" height="44" rx="12" ${S}/>
      <ellipse cx="322" cy="224" rx="14" ry="34" ${S}/>
      <ellipse cx="198" cy="224" rx="116" ry="62" ${S}/>
      <circle cx="144" cy="224" r="20" ${S}/><circle cx="200" cy="224" r="20" ${S}/><circle cx="256" cy="224" r="20" ${S}/>
    `,
  },
  {
    id: 'trans_rocket',
    category: 'transport',
    difficulty: 'easy',
    name: { ar: 'صاروخ سريع', fr: 'Fusée', en: 'Rocket Ship' },
    fact: {
      ar: 'ينطلق الصاروخ بسرعة هائلة ليصل برواد الفضاء إلى القمر والنجوم!',
      fr: 'La fusée décolle très vite pour voyager jusqu’aux étoiles.',
      en: 'Rockets blast off with bright flames to carry astronauts into outer space!',
    },
    numberHints: [
      { x: 200, y: 185, colorIndex: 1 },
      { x: 200, y: 180, colorIndex: 3 },
      { x: 200, y: 312, colorIndex: 5 },
    ],
    svgInner: `
      <path d="M 172 276 Q 200 356 228 276 Z" ${S}/>
      <path d="M 148 214 L 106 276 L 154 268 Z" ${S}/>
      <path d="M 252 214 L 294 276 L 246 268 Z" ${S}/>
      <path d="M 200 54 C 248 106, 256 186, 242 276 L 158 276 C 144 186, 152 106, 200 54 Z" ${S}/>
      <path d="M 164 114 Q 200 128 236 114" ${SN}/>
      <circle cx="200" cy="184" r="28" ${S}/>
    `,
  },

  // ==========================================
  // 8. LETTERS & NUMBERS (10 pages)
  // ==========================================
  {
    id: 'ln_alif',
    category: 'letters_numbers',
    difficulty: 'easy',
    name: { ar: 'حرف الألف (أ)', fr: 'Lettre Alif (أ)', en: 'Arabic Alif (أ)' },
    fact: {
      ar: 'حرف الألف (أ) هو أول حروف الأبجدية العربية الجميلة، مثل كلمة أَسَد!',
      fr: 'Alif (أ) est la toute première lettre de l’alphabet arabe !',
      en: 'Alif (أ) is the very first letter of the Arabic alphabet!',
    },
    numberHints: [
      { x: 200, y: 220, colorIndex: 1 },
      { x: 200, y: 102, colorIndex: 2 },
    ],
    svgInner: `
      <rect x="176" y="142" width="48" height="202" rx="18" ${S}/>
      <path d="M 224 94 C 224 70, 178 70, 178 96 C 178 112, 202 114, 224 114 L 224 128 L 172 128" ${S}/>
      <circle cx="96" cy="240" r="32" ${S}/><circle cx="304" cy="240" r="32" ${S}/>
    `,
  },
  {
    id: 'ln_baa',
    category: 'letters_numbers',
    difficulty: 'easy',
    name: { ar: 'حرف الباء (ب)', fr: 'Lettre Baa (ب)', en: 'Arabic Baa (ب)' },
    fact: {
      ar: 'حرف الباء (ب) يشبه القارب وتحته نقطة واحدة، مثل كلمة بَطّة!',
      fr: 'La lettre Baa (ب) ressemble à un bateau avec un point dessous.',
      en: 'Arabic letter Baa (ب) looks like a smiling boat with one dot underneath!',
    },
    numberHints: [
      { x: 200, y: 230, colorIndex: 3 },
      { x: 200, y: 310, colorIndex: 2 },
    ],
    svgInner: `
      <path d="M 88 156 Q 88 262 200 262 Q 312 262 312 156 L 278 156 Q 278 224 200 224 Q 122 224 122 156 Z" ${S}/>
      <circle cx="200" cy="308" r="24" ${S}/>
    `,
  },
  {
    id: 'ln_jeem',
    category: 'letters_numbers',
    difficulty: 'medium',
    name: { ar: 'حرف الجيم (ج)', fr: 'Lettre Jeem (ج)', en: 'Arabic Jeem (ج)' },
    fact: {
      ar: 'حرف الجيم (ج) يحمل نقطة داخل بطنه الجميل، مثل كلمة جَمَل!',
      fr: 'La lettre Jeem (ج) garde un joli point en son centre.',
      en: 'Arabic letter Jeem (ج) holds one friendly dot right inside its curve!',
    },
    numberHints: [
      { x: 185, y: 120, colorIndex: 4 },
      { x: 215, y: 245, colorIndex: 1 },
    ],
    svgInner: `
      <path d="M 122 110 L 266 110 L 266 144 Q 166 156 166 230 Q 166 296 246 296 L 278 296 L 278 332 L 240 332 C 122 332, 122 248, 122 226 C 122 184, 152 156, 184 144 L 122 144 Z" ${S}/>
      <circle cx="222" cy="236" r="22" ${S}/>
    `,
  },
  {
    id: 'ln_letter_a',
    category: 'letters_numbers',
    difficulty: 'easy',
    name: { ar: 'حرف A', fr: 'Lettre A', en: 'Letter A' },
    fact: {
      ar: 'الحرف A هو أول الحروف الإنجليزية والفرنسية، مثل كلمة Apple!',
      fr: 'La lettre A est la première lettre de l’alphabet, comme dans Avion !',
      en: 'A is the first letter of the alphabet — A is for Apple and Airplane!',
    },
    numberHints: [
      { x: 200, y: 130, colorIndex: 1 },
      { x: 132, y: 270, colorIndex: 2 },
    ],
    svgInner: `
      <path d="M 176 74 L 224 74 L 308 326 L 258 326 L 238 262 L 162 262 L 142 326 L 92 326 Z M 176 218 L 224 218 L 200 132 Z" fill-rule="evenodd" ${S}/>
      <circle cx="88" cy="112" r="22" ${S}/><circle cx="312" cy="112" r="22" ${S}/>
    `,
  },
  {
    id: 'ln_letter_b',
    category: 'letters_numbers',
    difficulty: 'easy',
    name: { ar: 'حرف B', fr: 'Lettre B', en: 'Letter B' },
    fact: {
      ar: 'الحرف B يبدأ به اسم Balloon وButterfly، وله بطنان مستديران!',
      fr: 'La lettre B commence des mots comme Ballon et Banane !',
      en: 'B is for Ball, Butterfly, and Bear — trace its two round loops!',
    },
    numberHints: [
      { x: 142, y: 200, colorIndex: 3 },
      { x: 256, y: 250, colorIndex: 5 },
    ],
    svgInner: `
      <path d="M 118 76 L 218 76 C 276 76, 286 122, 286 140 C 286 168, 266 184, 246 192 C 276 202, 294 226, 294 256 C 294 306, 256 326, 214 326 L 118 326 Z M 166 118 L 166 174 L 210 174 C 232 174, 238 158, 238 146 C 238 132, 228 118, 210 118 Z M 166 214 L 166 284 L 212 284 C 238 284, 246 266, 246 248 C 246 230, 234 214, 212 214 Z" fill-rule="evenodd" ${S}/>
    `,
  },
  {
    id: 'ln_letter_c',
    category: 'letters_numbers',
    difficulty: 'easy',
    name: { ar: 'حرف C', fr: 'Lettre C', en: 'Letter C' },
    fact: {
      ar: 'الحرف C يشبه الهلال المبتسم ويبدأ به اسم Cat وCar!',
      fr: 'La lettre C a la forme d’un joli croissant, comme Chat !',
      en: 'C is curved like a crescent moon — C is for Cat, Car, and Cake!',
    },
    numberHints: [
      { x: 120, y: 200, colorIndex: 5 },
    ],
    svgInner: `
      <path d="M 284 126 L 246 160 C 228 134, 198 126, 174 138 C 142 154, 134 202, 146 238 C 158 272, 198 284, 234 264 L 268 300 C 224 342, 134 334, 102 256 C 72 184, 108 98, 184 84 C 232 76, 266 98, 284 126 Z" ${S}/>
    `,
  },
  {
    id: 'ln_num_1',
    category: 'letters_numbers',
    difficulty: 'easy',
    name: { ar: 'الرقم 1', fr: 'Chiffre 1', en: 'Number 1' },
    fact: {
      ar: 'الرقم 1 هو البداية الجميلة لكل العدّ، مع نجمة واحدة لامعة!',
      fr: 'Le chiffre 1 représente une seule étoile brillante !',
      en: 'Number 1 stands tall and proud with one shining star beside it!',
    },
    numberHints: [
      { x: 200, y: 200, colorIndex: 1 },
      { x: 300, y: 120, colorIndex: 2 },
    ],
    svgInner: `
      <path d="M 178 76 L 228 76 L 228 284 L 274 284 L 274 328 L 128 328 L 128 284 L 178 284 L 178 134 L 136 162 L 116 122 Z" ${S}/>
      <polygon points="306,76 318,108 352,108 324,128 334,160 306,140 278,160 288,128 260,108 294,108" ${S}/>
    `,
  },
  {
    id: 'ln_num_2',
    category: 'letters_numbers',
    difficulty: 'easy',
    name: { ar: 'الرقم 2', fr: 'Chiffre 2', en: 'Number 2' },
    fact: {
      ar: 'الرقم 2 يمثل شيئين جميلين معاً، مثل تفاحتين!',
      fr: 'Le chiffre 2 représente deux jolies choses ensemble.',
      en: 'Number 2 curves like a swan — count two happy balloons!',
    },
    numberHints: [
      { x: 200, y: 125, colorIndex: 3 },
      { x: 96, y: 120, colorIndex: 8 },
    ],
    svgInner: `
      <path d="M 128 140 C 128 84, 274 74, 274 148 C 274 202, 204 238, 178 284 L 276 284 L 276 328 L 114 328 L 114 294 C 142 230, 224 196, 224 148 C 224 120, 176 116, 170 152 Z" ${S}/>
      <circle cx="94" cy="112" r="24" ${S}/><circle cx="316" cy="112" r="24" ${S}/>
    `,
  },
  {
    id: 'ln_num_3',
    category: 'letters_numbers',
    difficulty: 'easy',
    name: { ar: 'الرقم 3', fr: 'Chiffre 3', en: 'Number 3' },
    fact: {
      ar: 'الرقم 3 له قوسان ناعمان، ويمكننا عدّ 3 كرات ملونة!',
      fr: 'Le chiffre 3 a deux jolies courbes, comme 3 ballons !',
      en: 'Number 3 has two bouncy curves — count three bright circles!',
    },
    numberHints: [
      { x: 224, y: 132, colorIndex: 4 },
      { x: 96, y: 268, colorIndex: 2 },
    ],
    svgInner: `
      <path d="M 134 114 C 154 78, 266 76, 266 138 C 266 172, 240 190, 222 196 C 254 206, 276 232, 276 266 C 276 328, 152 338, 124 290 L 160 264 C 178 288, 226 286, 226 258 C 226 228, 198 218, 172 218 L 172 178 C 198 178, 218 166, 218 144 C 218 122, 182 118, 166 142 Z" ${S}/>
      <circle cx="88" cy="200" r="20" ${S}/><circle cx="88" cy="252" r="20" ${S}/><circle cx="88" cy="304" r="20" ${S}/>
    `,
  },
  {
    id: 'ln_num_5',
    category: 'letters_numbers',
    difficulty: 'medium',
    name: { ar: 'الرقم 5', fr: 'Chiffre 5', en: 'Number 5' },
    fact: {
      ar: 'الرقم 5 مثل أصابع يدنا الواحدة! هيا نلوّنه ونعدّ حتى خمسة.',
      fr: 'Le chiffre 5, c’est exactement le nombre de doigts d’une main !',
      en: 'Number 5 matches the five fingers on one hand — high five!',
    },
    numberHints: [
      { x: 205, y: 245, colorIndex: 6 },
      { x: 205, y: 100, colorIndex: 2 },
    ],
    svgInner: `
      <path d="M 136 80 L 266 80 L 266 126 L 176 126 L 170 176 C 232 162, 278 202, 278 254 C 278 318, 164 344, 118 294 L 152 262 C 178 290, 228 282, 228 248 C 228 214, 188 202, 154 222 L 122 204 Z" ${S}/>
    `,
  },

  // ==========================================
  // 9. GEOMETRIC SHAPES (10 pages)
  // ==========================================
  {
    id: 'shape_circle',
    category: 'shapes',
    difficulty: 'easy',
    name: { ar: 'دائرة مبهجة', fr: 'Cercle joyeux', en: 'Happy Circle' },
    fact: {
      ar: 'الدائرة شكل مستدير تماماً بلا زوايا، مثل الشمس والكرة والعجلة!',
      fr: 'Le cercle est tout rond sans aucun coin, comme un ballon !',
      en: 'A circle is perfectly round with zero corners, just like a bouncy ball!',
    },
    numberHints: [
      { x: 200, y: 200, colorIndex: 2 },
      { x: 200, y: 84, colorIndex: 5 },
    ],
    svgInner: `
      <circle cx="200" cy="200" r="134" ${S}/>
      <circle cx="200" cy="200" r="92" ${S}/>
      ${EYE(170, 186)}${EYE(230, 186)}
      <path d="M 176 226 Q 200 250 224 226" ${SN}/>
    `,
  },
  {
    id: 'shape_square',
    category: 'shapes',
    difficulty: 'easy',
    name: { ar: 'مربع مبتسم', fr: 'Carré souriant', en: 'Smiling Square' },
    fact: {
      ar: 'للمربع أربعة أضلاع متساوية وأربع زوايا قائمة، مثل مكعبات اللعب!',
      fr: 'Le carré a quatre côtés égaux et quatre jolis coins.',
      en: 'A square has four equal sides and four neat corners, just like toy blocks!',
    },
    numberHints: [
      { x: 200, y: 200, colorIndex: 3 },
      { x: 200, y: 90, colorIndex: 5 },
    ],
    svgInner: `
      <rect x="74" y="74" width="252" height="252" rx="16" ${S}/>
      <rect x="112" y="112" width="176" height="176" rx="12" ${S}/>
      ${EYE(172, 186)}${EYE(228, 186)}
      <path d="M 178 226 Q 200 248 222 226" ${SN}/>
    `,
  },
  {
    id: 'shape_triangle',
    category: 'shapes',
    difficulty: 'easy',
    name: { ar: 'مثلث لطيف', fr: 'Triangle', en: 'Triangle' },
    fact: {
      ar: 'للمثلث ثلاثة أضلاع وثلاث زوايا، مثل سقف البيت وشراع القارب!',
      fr: 'Le triangle a trois côtés et trois sommets pointus.',
      en: 'A triangle has three straight sides and three corners, like a mountain peak!',
    },
    numberHints: [
      { x: 200, y: 230, colorIndex: 4 },
      { x: 200, y: 120, colorIndex: 2 },
    ],
    svgInner: `
      <polygon points="200,62 340,324 60,324" ${S}/>
      <polygon points="200,126 290,296 110,296" ${S}/>
      ${EYE(178, 224)}${EYE(222, 224)}
      <path d="M 184 256 Q 200 272 216 256" ${SN}/>
    `,
  },
  {
    id: 'shape_star',
    category: 'shapes',
    difficulty: 'easy',
    name: { ar: 'نجمة لامعة', fr: 'Étoile brillante', en: 'Shining Star' },
    fact: {
      ar: 'النجمة لها خمس رؤوس لامعة وتضيء سماء الليل الصافية!',
      fr: 'L’étoile a cinq pointes et brille dans le ciel la nuit.',
      en: 'Stars have five bright points and twinkle high up in the night sky!',
    },
    numberHints: [
      { x: 200, y: 200, colorIndex: 2 },
      { x: 200, y: 92, colorIndex: 5 },
    ],
    svgInner: `
      <polygon points="200,56 238,144 334,152 260,214 282,310 200,260 118,310 140,214 66,152 162,144" ${S}/>
      ${EYE(178, 192)}${EYE(222, 192)}
      <path d="M 184 222 Q 200 238 216 222" ${SN}/>
    `,
  },
  {
    id: 'shape_heart',
    category: 'shapes',
    difficulty: 'easy',
    name: { ar: 'قلب سعيد', fr: 'Cœur joyeux', en: 'Happy Heart' },
    fact: {
      ar: 'القلب رمز الحب واللطف والمشاعر الدافئة مع العائلة والأصدقاء!',
      fr: 'Le cœur est le symbole de l’amour et de la gentillesse.',
      en: 'Hearts are a symbol of kindness, love, and sharing smiles!',
    },
    numberHints: [
      { x: 200, y: 200, colorIndex: 1 },
      { x: 138, y: 140, colorIndex: 8 },
    ],
    svgInner: `
      <path d="M 200 328 C 200 328, 66 244, 66 146 C 66 98, 104 68, 146 68 C 174 68, 192 84, 200 104 C 208 84, 226 68, 254 68 C 296 68, 334 98, 334 146 C 334 244, 200 328, 200 328 Z" ${S}/>
      ${EYE(166, 174)}${EYE(234, 174)}
      <path d="M 182 214 Q 200 232 218 214" ${SN}/>
    `,
  },
  {
    id: 'shape_hexagon',
    category: 'shapes',
    difficulty: 'medium',
    name: { ar: 'سداسي العسل', fr: 'Hexagone', en: 'Hexagon' },
    fact: {
      ar: 'السداسي له ستة أضلاع، وتبني به النحلات خلايا العسل الهندسية!',
      fr: 'L’hexagone a six côtés, comme les alvéoles des abeilles !',
      en: 'A hexagon has six sides — honeybees build their hives out of hexagons!',
    },
    numberHints: [
      { x: 200, y: 200, colorIndex: 2 },
      { x: 200, y: 100, colorIndex: 5 },
    ],
    svgInner: `
      <polygon points="200,66 316,133 316,267 200,334 84,267 84,133" ${S}/>
      <polygon points="200,126 264,163 264,237 200,274 136,237 136,163" ${S}/>
      <line x1="200" y1="66" x2="200" y2="126" ${SN}/><line x1="316" y1="133" x2="264" y2="163" ${SN}/>
      <line x1="316" y1="267" x2="264" y2="237" ${SN}/><line x1="200" y1="334" x2="200" y2="274" ${SN}/>
      <line x1="84" y1="267" x2="136" y2="237" ${SN}/><line x1="84" y1="133" x2="136" y2="163" ${SN}/>
    `,
  },
  {
    id: 'shape_diamond',
    category: 'shapes',
    difficulty: 'medium',
    name: { ar: 'معيّن وجوهرة', fr: 'Losange & Diamant', en: 'Diamond Gem' },
    fact: {
      ar: 'المعيّن له أربعة أضلاع متساوية ويشبه الجوهرة اللامعة!',
      fr: 'Le losange brille comme un joli diamant géométrique.',
      en: 'A diamond shape shines like a sparkling gem with four straight sides!',
    },
    numberHints: [
      { x: 200, y: 120, colorIndex: 3 },
      { x: 200, y: 230, colorIndex: 6 },
    ],
    svgInner: `
      <polygon points="124,96 276,96 334,164 200,326 66,164" ${S}/>
      <line x1="66" y1="164" x2="334" y2="164" ${SN}/>
      <polyline points="124,96 154,164 200,326 246,164 276,96" ${SN}/>
      <line x1="154" y1="164" x2="200" y2="96" ${SN}/><line x1="246" y1="164" x2="200" y2="96" ${SN}/>
    `,
  },
  {
    id: 'shape_mandala',
    category: 'shapes',
    difficulty: 'advanced',
    name: { ar: 'زهرة هندسية', fr: 'Mandala géométrique', en: 'Petal Mandala' },
    fact: {
      ar: 'تلوين الأشكال الهندسية المتماثلة يساعد على التركيز والهدوء!',
      fr: 'Colorier un mandala aide à se concentrer dans le calme.',
      en: 'Coloring symmetrical mandala patterns is calm, creative, and relaxing!',
    },
    numberHints: [
      { x: 200, y: 200, colorIndex: 2 },
      { x: 200, y: 108, colorIndex: 1 },
      { x: 290, y: 200, colorIndex: 3 },
    ],
    svgInner: `
      <circle cx="200" cy="200" r="136" ${S}/>
      <ellipse cx="200" cy="200" rx="126" ry="38" ${S}/>
      <ellipse cx="200" cy="200" rx="38" ry="126" ${S}/>
      <ellipse cx="200" cy="200" rx="126" ry="38" transform="rotate(45 200 200)" ${S}/>
      <ellipse cx="200" cy="200" rx="126" ry="38" transform="rotate(-45 200 200)" ${S}/>
      <circle cx="200" cy="200" r="46" ${S}/>
    `,
  },
  {
    id: 'shape_oval',
    category: 'shapes',
    difficulty: 'easy',
    name: { ar: 'بيضاوي مزخرف', fr: 'Ovale décoré', en: 'Patterned Oval' },
    fact: {
      ar: 'الشكل البيضاوي يشبه الدائرة الممدودة، مثل البيضة والبطيخة!',
      fr: 'L’ovale ressemble à un cercle allongé, comme un œuf décoré.',
      en: 'An oval is shaped like a stretched circle — decorate its wavy bands!',
    },
    numberHints: [
      { x: 200, y: 120, colorIndex: 8 },
      { x: 200, y: 200, colorIndex: 2 },
      { x: 200, y: 280, colorIndex: 3 },
    ],
    svgInner: `
      <ellipse cx="200" cy="200" rx="94" ry="132" ${S}/>
      <path d="M 114 156 Q 156 174 200 156 T 286 156" ${SN}/>
      <path d="M 106 206 Q 152 224 200 206 T 294 206" ${SN}/>
      <path d="M 118 256 Q 158 274 200 256 T 282 256" ${SN}/>
      <circle cx="164" cy="126" r="12" ${S}/><circle cx="236" cy="126" r="12" ${S}/>
    `,
  },
  {
    id: 'shape_pentagon',
    category: 'shapes',
    difficulty: 'medium',
    name: { ar: 'خماسي الأضلاع', fr: 'Pentagone', en: 'Pentagon' },
    fact: {
      ar: 'الخماسي شكل هندسي له خمسة أضلاع وخمس زوايا جميلة!',
      fr: 'Le pentagone possède exactement cinq côtés et cinq sommets.',
      en: 'A pentagon has five straight sides and looks just like a cozy tent!',
    },
    numberHints: [
      { x: 200, y: 200, colorIndex: 6 },
      { x: 200, y: 102, colorIndex: 5 },
    ],
    svgInner: `
      <polygon points="200,66 332,162 282,318 118,318 68,162" ${S}/>
      <polygon points="200,134 268,184 242,266 158,266 132,184" ${S}/>
      <line x1="200" y1="66" x2="200" y2="134" ${SN}/><line x1="332" y1="162" x2="268" y2="184" ${SN}/>
      <line x1="282" y1="318" x2="242" y2="266" ${SN}/><line x1="118" y1="318" x2="158" y2="266" ${SN}/>
      <line x1="68" y1="162" x2="132" y2="184" ${SN}/>
    `,
  },

  // ==========================================
  // 10. NATURE (10 pages)
  // ==========================================
  {
    id: 'nat_tree',
    category: 'nature',
    difficulty: 'easy',
    name: { ar: 'شجرة كبيرة', fr: 'Grand arbre', en: 'Oak Tree' },
    fact: {
      ar: 'الأشجار تمنحنا الهواء النقي والظل البارد وتأوي الطيور الجميلة!',
      fr: 'Les arbres donnent de l’ombre fraîche et de l’air pur.',
      en: 'Trees give us fresh oxygen, cool shade, and cozy homes for birds!',
    },
    numberHints: [
      { x: 200, y: 145, colorIndex: 4 },
      { x: 200, y: 290, colorIndex: 7 },
      { x: 164, y: 140, colorIndex: 1 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 174 220 L 166 352 L 234 352 L 226 220 Z" ${S}/>
      <path d="M 118 214 C 66 206, 66 132, 118 122 C 118 68, 184 52, 204 82 C 234 52, 294 74, 284 126 C 334 134, 334 210, 278 216 C 244 236, 154 236, 118 214 Z" ${S}/>
      <circle cx="154" cy="144" r="14" ${S}/><circle cx="242" cy="134" r="14" ${S}/><circle cx="198" cy="176" r="14" ${S}/>
    `,
  },
  {
    id: 'nat_flower',
    category: 'nature',
    difficulty: 'easy',
    name: { ar: 'زهرة متفتحة', fr: 'Fleur', en: 'Flower' },
    fact: {
      ar: 'تتفتح الأزهار في الربيع وتجذب الفراشات والنحل بألوانها وعطرها!',
      fr: 'Les fleurs s’ouvrent au printemps et attirent les papillons.',
      en: 'Flowers bloom in spring and welcome friendly bees and butterflies!',
    },
    numberHints: [
      { x: 200, y: 158, colorIndex: 2 },
      { x: 200, y: 84, colorIndex: 8 },
      { x: 200, y: 290, colorIndex: 4 },
    ],
    svgInner: `
      ${GROUND}
      <rect x="192" y="216" width="16" height="136" ${S}/>
      <path d="M 192 292 Q 134 268 126 298 Q 158 318 192 308 Z" ${S}/>
      <path d="M 208 274 Q 266 250 274 280 Q 242 300 208 290 Z" ${S}/>
      <circle cx="200" cy="84" r="36" ${S}/><circle cx="266" cy="128" r="36" ${S}/>
      <circle cx="244" cy="202" r="36" ${S}/><circle cx="156" cy="202" r="36" ${S}/>
      <circle cx="134" cy="128" r="36" ${S}/>
      <circle cx="200" cy="154" r="44" ${S}/>
      ${EYE(184, 146, 4)}${EYE(216, 146, 4)}
      <path d="M 188 168 Q 200 178 212 168" ${SN}/>
    `,
  },
  {
    id: 'nat_sun',
    category: 'nature',
    difficulty: 'easy',
    name: { ar: 'شمس مشرقة', fr: 'Soleil souriant', en: 'Sunny Sun' },
    fact: {
      ar: 'الشمس نجم قريب يمنح كوكب الأرض الدفء والضوء كل نهار!',
      fr: 'Le soleil réchauffe et éclaire toute la planète pendant la journée.',
      en: 'The sun is a bright star that gives Earth warm light every single day!',
    },
    numberHints: [
      { x: 200, y: 200, colorIndex: 2 },
      { x: 200, y: 78, colorIndex: 5 },
    ],
    svgInner: `
      <polygon points="200,52 218,98 182,98" ${S}/>
      <polygon points="200,348 218,302 182,302" ${S}/>
      <polygon points="52,200 98,182 98,218" ${S}/>
      <polygon points="348,200 302,182 302,218" ${S}/>
      <polygon points="94,94 136,114 114,136" ${S}/>
      <polygon points="306,94 264,114 286,136" ${S}/>
      <polygon points="94,306 136,286 114,264" ${S}/>
      <polygon points="306,306 264,286 286,264" ${S}/>
      <circle cx="200" cy="200" r="88" ${S}/>
      ${EYE(170, 188)}${EYE(230, 188)}
      <path d="M 176 226 Q 200 248 224 226" ${SN}/>
    `,
  },
  {
    id: 'nat_moon',
    category: 'nature',
    difficulty: 'easy',
    name: { ar: 'قمر ونجوم', fr: 'Lune et étoiles', en: 'Moon & Stars' },
    fact: {
      ar: 'يظهر القمر في سماء الليل الهادئة ومعه نجوم صغيرة تتلألأ!',
      fr: 'La lune veille sur la nuit avec ses petites amies les étoiles.',
      en: 'The crescent moon glows softly in the night sky beside twinkling stars!',
    },
    numberHints: [
      { x: 144, y: 200, colorIndex: 2 },
      { x: 266, y: 120, colorIndex: 5 },
    ],
    svgInner: `
      <path d="M 224 76 C 146 76, 86 134, 86 204 C 86 274, 146 332, 224 332 C 176 310, 152 258, 152 204 C 152 150, 176 98, 224 76 Z" ${S}/>
      <polygon points="266,92 276,118 304,118 282,134 290,160 266,144 242,160 250,134 228,118 256,118" ${S}/>
      <polygon points="294,218 302,238 324,238 306,250 312,272 294,258 276,272 282,250 264,238 286,238" ${S}/>
    `,
  },
  {
    id: 'nat_mountains',
    category: 'nature',
    difficulty: 'medium',
    name: { ar: 'جبال ونهر', fr: 'Montagnes et rivière', en: 'Mountain Valley' },
    fact: {
      ar: 'تنحدر الأنهار العذبة من قمم الجبال الشاهقة لتسقي الحقول الخضراء.',
      fr: 'Les rivières fraîches descendent des hautes montagnes vers la vallée.',
      en: 'Fresh rivers flow down from snowy mountain peaks into green valleys!',
    },
    numberHints: [
      { x: 296, y: 92, colorIndex: 2 },
      { x: 162, y: 205, colorIndex: 7 },
      { x: 205, y: 315, colorIndex: 3 },
    ],
    svgInner: `
      <circle cx="296" cy="96" r="32" ${S}/>
      <polygon points="50,276 154,108 264,276" ${S}/>
      <polygon points="184,276 276,136 362,276" ${S}/>
      <polyline points="122,160 144,174 166,158 186,160" ${SN}/>
      <polyline points="248,178 276,192 304,178" ${SN}/>
      <path d="M 36 276 L 364 276" ${SN}/>
      <path d="M 190 276 Q 146 314 166 352 L 246 352 Q 214 314 232 276 Z" ${S}/>
    `,
  },
  {
    id: 'nat_rainbow',
    category: 'nature',
    difficulty: 'easy',
    name: { ar: 'قوس قزح', fr: 'Arc-en-ciel', en: 'Rainbow & Clouds' },
    fact: {
      ar: 'يظهر قوس قزح بسبعة ألوان ساحرة بعد سقوط المطر وظهور الشمس!',
      fr: 'L’arc-en-ciel apparaît avec sept belles couleurs après la pluie.',
      en: 'Rainbows shine with seven magical colors when sunlight meets raindrops!',
    },
    numberHints: [
      { x: 200, y: 120, colorIndex: 1 },
      { x: 200, y: 148, colorIndex: 5 },
      { x: 200, y: 176, colorIndex: 2 },
      { x: 200, y: 202, colorIndex: 4 },
    ],
    svgInner: `
      <path d="M 64 256 A 136 136 0 0 1 336 256" ${SN}/>
      <path d="M 88 256 A 112 112 0 0 1 312 256" ${SN}/>
      <path d="M 112 256 A 88 88 0 0 1 288 256" ${SN}/>
      <path d="M 136 256 A 64 64 0 0 1 264 256" ${SN}/>
      <path d="M 160 256 A 40 40 0 0 1 240 256" ${SN}/>
      <path d="M 48 286 C 32 286, 28 254, 54 248 C 60 222, 98 222, 108 242 C 134 236, 152 262, 134 286 Z" ${S}/>
      <path d="M 266 286 C 248 262, 266 236, 292 242 C 302 222, 340 222, 346 248 C 372 254, 368 286, 352 286 Z" ${S}/>
    `,
  },
  {
    id: 'nat_garden',
    category: 'nature',
    difficulty: 'medium',
    name: { ar: 'حديقة الزهور', fr: 'Jardin fleuri', en: 'Tulip Garden' },
    fact: {
      ar: 'نزرع الزهور في الحديقة ونسقيها بالماء لتنمو وتبهج المكان!',
      fr: 'On arrose les tulipes du jardin pour les voir grandir.',
      en: 'Watering flowers in a sunny garden helps bright tulips grow tall!',
    },
    numberHints: [
      { x: 118, y: 170, colorIndex: 1 },
      { x: 200, y: 145, colorIndex: 2 },
      { x: 282, y: 170, colorIndex: 6 },
    ],
    svgInner: `
      ${GROUND}
      <line x1="118" y1="218" x2="118" y2="348" ${SN}/><line x1="200" y1="196" x2="200" y2="348" ${SN}/><line x1="282" y1="218" x2="282" y2="348" ${SN}/>
      <path d="M 88 164 L 106 184 L 118 160 L 130 184 L 148 164 C 154 206, 134 222, 118 222 C 102 222, 82 206, 88 164 Z" ${S}/>
      <path d="M 168 134 L 188 156 L 200 130 L 212 156 L 232 134 C 238 180, 218 198, 200 198 C 182 198, 162 180, 168 134 Z" ${S}/>
      <path d="M 252 164 L 270 184 L 282 160 L 294 184 L 312 164 C 318 206, 298 222, 282 222 C 266 222, 246 206, 252 164 Z" ${S}/>
      <path d="M 118 312 Q 78 292 78 320 Q 98 334 118 326 Z" ${S}/>
      <path d="M 200 296 Q 240 276 240 304 Q 220 318 200 310 Z" ${S}/>
    `,
  },
  {
    id: 'nat_waterfall',
    category: 'nature',
    difficulty: 'advanced',
    name: { ar: 'شلال مائي', fr: 'Cascade', en: 'Waterfall' },
    fact: {
      ar: 'الشلال منظر طبيعي مدهش تتدفق فيه المياه الصافية من الصخور!',
      fr: 'L’eau pure de la cascade tombe joyeusement sur les rochers.',
      en: 'Waterfalls cascade down rocky cliffs into clear splashing pools below!',
    },
    numberHints: [
      { x: 200, y: 200, colorIndex: 3 },
      { x: 96, y: 210, colorIndex: 7 },
      { x: 100, y: 120, colorIndex: 4 },
    ],
    svgInner: `
      <path d="M 48 164 L 154 164 L 146 312 L 48 312 Z" ${S}/>
      <path d="M 246 164 L 352 164 L 352 312 L 254 312 Z" ${S}/>
      <path d="M 154 164 L 246 164 L 254 312 L 146 312 Z" ${S}/>
      <line x1="178" y1="184" x2="174" y2="284" ${SN}/><line x1="200" y1="176" x2="200" y2="292" ${SN}/><line x1="222" y1="184" x2="226" y2="284" ${SN}/>
      <circle cx="96" cy="112" r="38" ${S}/><rect x="88" y="138" width="16" height="26" ${S}/>
      <ellipse cx="200" cy="326" rx="146" ry="28" ${S}/>
    `,
  },
  {
    id: 'nat_cactus',
    category: 'nature',
    difficulty: 'easy',
    name: { ar: 'صبار الصحراء', fr: 'Cactus du désert', en: 'Desert Cactus' },
    fact: {
      ar: 'يخزن الصبار الماء في داخله ليصمد في الصحراء وتنمو عليه زهرة جميلة!',
      fr: 'Le cactus garde l’eau à l’intérieur pour vivre dans le désert.',
      en: 'Desert cactuses store water inside and even bloom with bright flowers!',
    },
    numberHints: [
      { x: 200, y: 200, colorIndex: 4 },
      { x: 200, y: 84, colorIndex: 8 },
      { x: 200, y: 315, colorIndex: 5 },
    ],
    svgInner: `
      <polygon points="142,276 258,276 244,344 156,344" ${S}/>
      <rect x="132" y="256" width="136" height="24" rx="6" ${S}/>
      <path d="M 176 256 L 176 122 A 24 24 0 0 1 224 122 L 224 256 Z" ${S}/>
      <path d="M 176 196 L 136 196 Q 116 196 116 164 L 116 144 A 14 14 0 0 1 144 144 L 144 170 L 176 170 Z" ${S}/>
      <path d="M 224 216 L 264 216 Q 284 216 284 184 L 284 164 A 14 14 0 0 0 256 164 L 256 190 L 224 190 Z" ${S}/>
      <circle cx="200" cy="84" r="18" ${S}/>
    `,
  },
  {
    id: 'nat_leaf',
    category: 'nature',
    difficulty: 'easy',
    name: { ar: 'ورقة خريف', fr: 'Feuille d’automne', en: 'Autumn Leaf' },
    fact: {
      ar: 'في فصل الخريف تتحول أوراق الشجر إلى اللون الذهبي والبرتقالي والأحمر!',
      fr: 'En automne, les feuilles deviennent jaunes, orange et rouges.',
      en: 'In autumn, tree leaves turn warm shades of gold, orange, and red!',
    },
    numberHints: [
      { x: 200, y: 185, colorIndex: 5 },
      { x: 200, y: 318, colorIndex: 7 },
    ],
    svgInner: `
      <path d="M 200 62 C 132 114, 102 186, 126 256 C 142 302, 178 308, 200 308 C 222 308, 258 302, 274 256 C 298 186, 268 114, 200 62 Z" ${S}/>
      <line x1="200" y1="88" x2="200" y2="346" ${SN}/>
      <line x1="200" y1="154" x2="152" y2="128" ${SN}/><line x1="200" y1="154" x2="248" y2="128" ${SN}/>
      <line x1="200" y1="206" x2="142" y2="176" ${SN}/><line x1="200" y1="206" x2="258" y2="176" ${SN}/>
      <line x1="200" y1="258" x2="152" y2="232" ${SN}/><line x1="200" y1="258" x2="248" y2="232" ${SN}/>
    `,
  },
];
