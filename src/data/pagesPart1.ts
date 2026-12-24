import { ColoringPage } from '../types/app';

const S = 'stroke="#111827" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF"';
const SN = 'stroke="#111827" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"';
const EYE = (cx: number, cy: number, r = 6) =>
  `<circle cx="${cx}" cy="${cy}" r="${r + 4}" ${S}/><circle cx="${cx}" cy="${cy}" r="${r - 1}" fill="#111827"/>`;
const GROUND = `<path d="M 30 355 Q 200 342 370 355" ${SN}/>`;

export const PAGES_PART_1: ColoringPage[] = [
  // ==========================================
  // 1. WILD ANIMALS (10 pages)
  // ==========================================
  {
    id: 'wild_lion',
    category: 'wild_animals',
    difficulty: 'easy',
    name: { ar: 'أسد', fr: 'Lion', en: 'Lion' },
    fact: {
      ar: 'الأسد يُلقب بملك الغابة، وللذكر لبدة جميلة حول رأسه!',
      fr: 'Le lion est le roi de la savane et possède une belle crinière.',
      en: 'The lion is known as the king of the jungle and has a fluffy mane!',
    },
    numberHints: [
      { x: 200, y: 80, colorIndex: 5 },
      { x: 200, y: 155, colorIndex: 2 },
      { x: 200, y: 275, colorIndex: 2 },
      { x: 200, y: 280, colorIndex: 7 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 255 280 Q 320 260 325 210 Q 340 195 330 225 Q 315 285 260 295" ${S}/>
      <ellipse cx="330" cy="205" rx="14" ry="18" ${S}/>
      <ellipse cx="200" cy="275" rx="68" ry="52" ${S}/>
      <rect x="148" y="300" width="26" height="52" rx="12" ${S}/>
      <rect x="226" y="300" width="26" height="52" rx="12" ${S}/>
      <ellipse cx="200" cy="285" rx="34" ry="30" ${S}/>
      <path d="M 200 58 L 222 76 L 250 68 L 260 95 L 288 102 L 282 130 L 302 152 L 282 175 L 290 202 L 262 212 L 252 238 L 222 232 L 200 248 L 178 232 L 148 238 L 138 212 L 110 202 L 118 175 L 98 152 L 118 130 L 112 102 L 140 95 L 150 68 L 178 76 Z" ${S}/>
      <circle cx="145" cy="106" r="18" ${S}/><circle cx="255" cy="106" r="18" ${S}/>
      <circle cx="200" cy="155" r="56" ${S}/>
      ${EYE(180, 145)}${EYE(220, 145)}
      <polygon points="190,165 210,165 200,178" fill="#111827"/>
      <path d="M 184 185 Q 200 198 216 185" ${SN}/>
    `,
  },
  {
    id: 'wild_tiger',
    category: 'wild_animals',
    difficulty: 'medium',
    name: { ar: 'نمر', fr: 'Tigre', en: 'Tiger' },
    fact: {
      ar: 'النمر هو أكبر قطط العالم، ولكل نمر خطوط فريدة كالبصمة!',
      fr: 'Le tigre est le plus grand félin, chaque pelage a des rayures uniques.',
      en: 'Tigers are the biggest wild cats, and every tiger has unique stripes!',
    },
    numberHints: [
      { x: 200, y: 150, colorIndex: 5 },
      { x: 200, y: 270, colorIndex: 5 },
      { x: 200, y: 285, colorIndex: 2 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 268 275 Q 335 265 340 215 Q 345 198 330 210 Q 320 250 265 262" ${S}/>
      <ellipse cx="200" cy="272" rx="74" ry="52" ${S}/>
      <rect x="144" y="298" width="28" height="54" rx="12" ${S}/>
      <rect x="228" y="298" width="28" height="54" rx="12" ${S}/>
      <ellipse cx="200" cy="285" rx="34" ry="30" ${S}/>
      <path d="M 134 252 L 154 258 L 132 272 Z" fill="#111827"/>
      <path d="M 266 252 L 246 258 L 268 272 Z" fill="#111827"/>
      <circle cx="145" cy="96" r="22" ${S}/><circle cx="255" cy="96" r="22" ${S}/>
      <circle cx="200" cy="148" r="64" ${S}/>
      <path d="M 192 86 L 200 108 L 208 86 Z" fill="#111827"/>
      <path d="M 140 140 L 160 146 L 138 156 Z" fill="#111827"/>
      <path d="M 260 140 L 240 146 L 262 156 Z" fill="#111827"/>
      <ellipse cx="200" cy="175" rx="30" ry="22" ${S}/>
      ${EYE(176, 138)}${EYE(224, 138)}
      <polygon points="191,162 209,162 200,174" fill="#111827"/>
      <path d="M 185 180 Q 200 192 215 180" ${SN}/>
    `,
  },
  {
    id: 'wild_elephant',
    category: 'wild_animals',
    difficulty: 'easy',
    name: { ar: 'فيل', fr: 'Éléphant', en: 'Elephant' },
    fact: {
      ar: 'يستخدم الفيل خرطومه الطويل للشرب والتقاط الطعام والتحية!',
      fr: 'L’éléphant utilise sa longue trompe pour boire et attraper des fruits.',
      en: 'Elephants use their long trunks to drink water, grab food, and say hello!',
    },
    numberHints: [
      { x: 105, y: 150, colorIndex: 8 },
      { x: 205, y: 145, colorIndex: 3 },
      { x: 215, y: 265, colorIndex: 3 },
    ],
    svgInner: `
      ${GROUND}
      <ellipse cx="106" cy="152" rx="48" ry="62" ${S}/>
      <ellipse cx="294" cy="152" rx="48" ry="62" ${S}/>
      <ellipse cx="106" cy="155" rx="28" ry="40" ${S}/>
      <ellipse cx="294" cy="155" rx="28" ry="40" ${S}/>
      <ellipse cx="200" cy="262" rx="82" ry="64" ${S}/>
      <rect x="135" y="294" width="34" height="58" rx="14" ${S}/>
      <rect x="231" y="294" width="34" height="58" rx="14" ${S}/>
      <circle cx="200" cy="150" r="64" ${S}/>
      ${EYE(176, 134)}${EYE(224, 134)}
      <path d="M 186 164 Q 186 245 232 246 Q 250 246 250 226 Q 250 212 234 214 Q 214 216 214 164 Z" ${S}/>
      <path d="M 164 176 Q 150 198 168 202 Q 178 192 174 176 Z" ${S}/>
      <path d="M 236 176 Q 250 198 232 202 Q 222 192 226 176 Z" ${S}/>
    `,
  },
  {
    id: 'wild_giraffe',
    category: 'wild_animals',
    difficulty: 'medium',
    name: { ar: 'زرافة', fr: 'Girafe', en: 'Giraffe' },
    fact: {
      ar: 'الزرافة هي أطول حيوان على وجه الأرض وتأكل أوراق الأشجار العالية!',
      fr: 'La girafe est l’animal le plus grand du monde grâce à son long cou.',
      en: 'The giraffe is the tallest land animal and loves eating leaves high in trees!',
    },
    numberHints: [
      { x: 200, y: 175, colorIndex: 2 },
      { x: 215, y: 270, colorIndex: 5 },
      { x: 185, y: 260, colorIndex: 7 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 262 265 L 302 295" ${SN}/>
      <ellipse cx="298" cy="300" rx="10" ry="14" ${S}/>
      <ellipse cx="212" cy="272" rx="68" ry="44" ${S}/>
      <rect x="160" y="298" width="20" height="54" rx="8" ${S}/>
      <rect x="242" y="298" width="20" height="54" rx="8" ${S}/>
      <path d="M 176 250 L 184 115 L 214 115 L 222 250 Z" ${S}/>
      <circle cx="195" cy="175" r="10" ${S}/><circle cx="206" cy="215" r="11" ${S}/>
      <circle cx="194" cy="272" r="15" ${S}/><circle cx="235" cy="264" r="13" ${S}/><circle cx="216" cy="292" r="11" ${S}/>
      <line x1="184" y1="78" x2="178" y2="54" ${SN}/><circle cx="177" cy="50" r="8" ${S}/>
      <line x1="212" y1="78" x2="218" y2="54" ${SN}/><circle cx="219" cy="50" r="8" ${S}/>
      <ellipse cx="164" cy="86" rx="18" ry="10" ${S}/><ellipse cx="232" cy="86" rx="18" ry="10" ${S}/>
      <ellipse cx="198" cy="100" rx="34" ry="30" ${S}/>
      <ellipse cx="198" cy="116" rx="22" ry="15" ${S}/>
      ${EYE(184, 92, 5)}${EYE(212, 92, 5)}
      <path d="M 190 120 Q 198 128 206 120" ${SN}/>
    `,
  },
  {
    id: 'wild_monkey',
    category: 'wild_animals',
    difficulty: 'easy',
    name: { ar: 'قرد', fr: 'Singe', en: 'Monkey' },
    fact: {
      ar: 'القرد مرح ويحب التسلق بين أغصان الأشجار وتناول الموز!',
      fr: 'Le singe adore grimper aux arbres et manger de bonnes bananes.',
      en: 'Monkeys love swinging through tree branches and eating sweet bananas!',
    },
    numberHints: [
      { x: 200, y: 150, colorIndex: 7 },
      { x: 200, y: 270, colorIndex: 7 },
      { x: 200, y: 280, colorIndex: 2 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 260 280 Q 335 275 335 220 Q 335 180 302 185 Q 286 190 295 206" ${SN}/>
      <ellipse cx="200" cy="272" rx="64" ry="52" ${S}/>
      <ellipse cx="200" cy="278" rx="38" ry="34" ${S}/>
      <rect x="148" y="302" width="24" height="50" rx="11" ${S}/>
      <rect x="228" y="302" width="24" height="50" rx="11" ${S}/>
      <circle cx="130" cy="145" r="24" ${S}/><circle cx="270" cy="145" r="24" ${S}/>
      <circle cx="200" cy="148" r="58" ${S}/>
      <ellipse cx="200" cy="166" rx="44" ry="32" ${S}/>
      <circle cx="180" cy="134" r="18" ${S}/><circle cx="220" cy="134" r="18" ${S}/>
      ${EYE(180, 134)}${EYE(220, 134)}
      <path d="M 182 174 Q 200 190 218 174" ${SN}/>
    `,
  },
  {
    id: 'wild_bear',
    category: 'wild_animals',
    difficulty: 'easy',
    name: { ar: 'دب', fr: 'Ours', en: 'Bear' },
    fact: {
      ar: 'الدب حيوان قوي ولطيف يحب التوت والعسل والنوم في الشتاء.',
      fr: 'L’ours adore le miel et les baies, et dort pendant tout l’hiver.',
      en: 'Bears are strong and cuddly, and they love eating sweet berries and honey!',
    },
    numberHints: [
      { x: 200, y: 145, colorIndex: 7 },
      { x: 200, y: 270, colorIndex: 7 },
      { x: 200, y: 278, colorIndex: 5 },
    ],
    svgInner: `
      ${GROUND}
      <ellipse cx="200" cy="272" rx="76" ry="58" ${S}/>
      <ellipse cx="200" cy="276" rx="44" ry="38" ${S}/>
      <rect x="136" y="302" width="32" height="50" rx="14" ${S}/>
      <rect x="232" y="302" width="32" height="50" rx="14" ${S}/>
      <circle cx="144" cy="96" r="24" ${S}/><circle cx="256" cy="96" r="24" ${S}/>
      <circle cx="200" cy="146" r="64" ${S}/>
      <ellipse cx="200" cy="168" rx="30" ry="22" ${S}/>
      ${EYE(176, 134)}${EYE(224, 134)}
      <ellipse cx="200" cy="160" rx="11" ry="8" fill="#111827"/>
      <path d="M 186 176 Q 200 186 214 176" ${SN}/>
    `,
  },
  {
    id: 'wild_fox',
    category: 'wild_animals',
    difficulty: 'medium',
    name: { ar: 'ثعلب', fr: 'Renard', en: 'Fox' },
    fact: {
      ar: 'الثعلب ذكي وسريع ويمتلك ذيلاً كثيفاً يدفئه في الليالي الباردة.',
      fr: 'Le renard est très rusé et possède une grande queue touffue.',
      en: 'Foxes are clever and fast, with a fluffy tail that keeps them warm!',
    },
    numberHints: [
      { x: 200, y: 145, colorIndex: 5 },
      { x: 200, y: 268, colorIndex: 5 },
      { x: 315, y: 235, colorIndex: 5 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 248 292 Q 345 295 345 225 Q 345 190 305 215 Q 275 235 255 268 Z" ${S}/>
      <path d="M 326 204 Q 345 198 344 226 Q 320 220 315 210 Z" ${S}/>
      <ellipse cx="200" cy="272" rx="64" ry="52" ${S}/>
      <ellipse cx="200" cy="276" rx="34" ry="34" ${S}/>
      <rect x="150" y="302" width="24" height="50" rx="11" ${S}/>
      <rect x="226" y="302" width="24" height="50" rx="11" ${S}/>
      <polygon points="140,120 148,54 182,98" ${S}/>
      <polygon points="260,120 252,54 218,98" ${S}/>
      <path d="M 134 146 Q 134 94 200 94 Q 266 94 266 146 Q 266 184 200 198 Q 134 184 134 146 Z" ${S}/>
      <path d="M 136 156 Q 170 156 200 198 Q 136 184 136 156 Z" ${S}/>
      <path d="M 264 156 Q 230 156 200 198 Q 264 184 264 156 Z" ${S}/>
      ${EYE(176, 138)}${EYE(224, 138)}
      <circle cx="200" cy="184" r="9" fill="#111827"/>
    `,
  },
  {
    id: 'wild_zebra',
    category: 'wild_animals',
    difficulty: 'advanced',
    name: { ar: 'حمار وحشي', fr: 'Zèbre', en: 'Zebra' },
    fact: {
      ar: 'للحمار الوحشي خطوط بيضاء وسوداء تساعده على التمويه وسط القطيع!',
      fr: 'Les rayures noires et blanches du zèbre l’aident à se camoufler.',
      en: 'Zebras have black and white stripes that help protect them in the herd!',
    },
    numberHints: [
      { x: 190, y: 265, colorIndex: 1 },
      { x: 245, y: 265, colorIndex: 3 },
      { x: 185, y: 120, colorIndex: 2 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 278 255 Q 325 270 322 308" ${SN}/>
      <ellipse cx="216" cy="264" rx="74" ry="48" ${S}/>
      <rect x="156" y="294" width="20" height="58" rx="8" ${S}/>
      <rect x="192" y="298" width="20" height="54" rx="8" ${S}/>
      <rect x="242" y="298" width="20" height="54" rx="8" ${S}/>
      <rect x="266" y="294" width="20" height="58" rx="8" ${S}/>
      <path d="M 152 246 L 144 128 L 194 128 L 204 246 Z" ${S}/>
      <path d="M 192 128 L 210 144 L 194 160 L 210 176 L 196 192 L 212 210 L 198 225" ${S}/>
      <path d="M 185 225 L 185 305" ${SN}/><path d="M 215 220 L 215 310" ${SN}/><path d="M 245 222 L 245 308" ${SN}/>
      <polygon points="146,112 138,70 164,96" ${S}/>
      <polygon points="184,112 192,70 166,96" ${S}/>
      <ellipse cx="154" cy="128" rx="44" ry="30" ${S}/>
      ${EYE(162, 120, 5)}
      <circle cx="122" cy="134" r="5" fill="#111827"/>
    `,
  },
  {
    id: 'wild_kangaroo',
    category: 'wild_animals',
    difficulty: 'medium',
    name: { ar: 'كنغر', fr: 'Kangourou', en: 'Kangaroo' },
    fact: {
      ar: 'الكنغر يقفز لمسافات بعيدة ويحمل صغيره في جراب دافئ على بطنه!',
      fr: 'Le kangourou fait de grands sauts et garde son bébé dans sa poche.',
      en: 'Kangaroos can hop very far and carry their babies safely in a pouch!',
    },
    numberHints: [
      { x: 200, y: 245, colorIndex: 7 },
      { x: 200, y: 278, colorIndex: 5 },
      { x: 195, y: 125, colorIndex: 7 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 232 290 Q 320 302 340 264 Q 344 252 326 254 Q 290 278 232 268 Z" ${S}/>
      <ellipse cx="195" cy="250" rx="54" ry="64" ${S}/>
      <path d="M 155 256 Q 195 245 235 256 Q 230 300 195 300 Q 160 300 155 256 Z" ${S}/>
      <circle cx="195" cy="236" r="18" ${S}/>
      ${EYE(189, 234, 3)}${EYE(201, 234, 3)}
      <ellipse cx="154" cy="340" rx="34" ry="12" ${S}/>
      <ellipse cx="236" cy="340" rx="34" ry="12" ${S}/>
      <ellipse cx="176" cy="112" rx="14" ry="38" ${S}/>
      <ellipse cx="214" cy="112" rx="14" ry="38" ${S}/>
      <circle cx="195" cy="148" r="40" ${S}/>
      ${EYE(180, 142, 5)}${EYE(210, 142, 5)}
      <ellipse cx="195" cy="162" rx="16" ry="12" ${S}/>
      <circle cx="195" cy="158" r="5" fill="#111827"/>
    `,
  },
  {
    id: 'wild_panda',
    category: 'wild_animals',
    difficulty: 'easy',
    name: { ar: 'باندا', fr: 'Panda', en: 'Panda' },
    fact: {
      ar: 'الباندا لطيف جداً ويقضي معظم يومه في تناول أعواد الخيزران الخضراء.',
      fr: 'Le panda adore croquer des tiges de bambou vert toute la journée.',
      en: 'Pandas are gentle bears that spend most of their day munching green bamboo!',
    },
    numberHints: [
      { x: 145, y: 95, colorIndex: 6 },
      { x: 200, y: 155, colorIndex: 2 },
      { x: 320, y: 200, colorIndex: 4 },
    ],
    svgInner: `
      ${GROUND}
      <rect x="312" y="100" width="16" height="252" rx="6" ${S}/>
      <ellipse cx="294" cy="155" rx="22" ry="9" transform="rotate(-25 294 155)" ${S}/>
      <ellipse cx="344" cy="195" rx="22" ry="9" transform="rotate(25 344 195)" ${S}/>
      <ellipse cx="195" cy="268" rx="74" ry="58" ${S}/>
      <ellipse cx="145" cy="245" rx="22" ry="36" transform="rotate(25 145 245)" ${S}/>
      <ellipse cx="245" cy="245" rx="22" ry="36" transform="rotate(-25 245 245)" ${S}/>
      <circle cx="150" cy="330" r="24" ${S}/><circle cx="240" cy="330" r="24" ${S}/>
      <circle cx="142" cy="95" r="24" ${S}/><circle cx="248" cy="95" r="24" ${S}/>
      <circle cx="195" cy="146" r="64" ${S}/>
      <ellipse cx="168" cy="140" rx="20" ry="24" transform="rotate(-15 168 140)" ${S}/>
      <ellipse cx="222" cy="140" rx="20" ry="24" transform="rotate(15 222 140)" ${S}/>
      ${EYE(168, 140)}${EYE(222, 140)}
      <ellipse cx="195" cy="164" rx="11" ry="8" fill="#111827"/>
      <path d="M 182 178 Q 195 190 208 178" ${SN}/>
    `,
  },

  // ==========================================
  // 2. PETS & FARM (10 pages)
  // ==========================================
  {
    id: 'pet_cat',
    category: 'pets',
    difficulty: 'easy',
    name: { ar: 'قطة', fr: 'Chat', en: 'Cat' },
    fact: {
      ar: 'القطة نظيفة ولطيفة وتصدر صوت الخرخرة عندما تكون سعيدة!',
      fr: 'Le chat ronronne doucement lorsqu’il est très content.',
      en: 'Cats keep themselves super clean and purr softly when they are happy!',
    },
    numberHints: [
      { x: 200, y: 150, colorIndex: 5 },
      { x: 200, y: 270, colorIndex: 5 },
      { x: 200, y: 280, colorIndex: 8 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 255 295 Q 325 285 322 225 Q 320 205 304 215 Q 305 268 250 278" ${S}/>
      <ellipse cx="200" cy="272" rx="64" ry="54" ${S}/>
      <ellipse cx="200" cy="278" rx="34" ry="34" ${S}/>
      <rect x="152" y="304" width="24" height="48" rx="12" ${S}/>
      <rect x="224" y="304" width="24" height="48" rx="12" ${S}/>
      <polygon points="142,126 144,68 184,102" ${S}/>
      <polygon points="258,126 256,68 216,102" ${S}/>
      <circle cx="200" cy="148" r="58" ${S}/>
      ${EYE(176, 140)}${EYE(224, 140)}
      <polygon points="192,158 208,158 200,168" fill="#111827"/>
      <path d="M 184 176 Q 200 186 216 176" ${SN}/>
      <line x1="126" y1="152" x2="158" y2="158" ${SN}/><line x1="124" y1="168" x2="158" y2="168" ${SN}/>
      <line x1="274" y1="152" x2="242" y2="158" ${SN}/><line x1="276" y1="168" x2="242" y2="168" ${SN}/>
    `,
  },
  {
    id: 'pet_dog',
    category: 'pets',
    difficulty: 'easy',
    name: { ar: 'كلب', fr: 'Chien', en: 'Dog' },
    fact: {
      ar: 'الكلب صديق وفيّ يحب اللعب بالكرة وهزّ ذيله بفرح!',
      fr: 'Le chien est un ami fidèle qui adore jouer à la balle.',
      en: 'Dogs are loyal friends who love playing fetch and wagging their tails!',
    },
    numberHints: [
      { x: 200, y: 145, colorIndex: 7 },
      { x: 200, y: 270, colorIndex: 7 },
      { x: 200, y: 215, colorIndex: 1 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 258 276 Q 315 248 312 212 Q 298 205 292 222 Q 288 250 250 264" ${S}/>
      <ellipse cx="200" cy="272" rx="68" ry="52" ${S}/>
      <rect x="148" y="302" width="26" height="50" rx="12" ${S}/>
      <rect x="226" y="302" width="26" height="50" rx="12" ${S}/>
      <ellipse cx="132" cy="148" rx="22" ry="48" transform="rotate(14 132 148)" ${S}/>
      <ellipse cx="268" cy="148" rx="22" ry="48" transform="rotate(-14 268 148)" ${S}/>
      <circle cx="200" cy="146" r="58" ${S}/>
      <rect x="166" y="202" width="68" height="16" rx="8" ${S}/>
      <circle cx="200" cy="224" r="10" ${S}/>
      <ellipse cx="200" cy="168" rx="30" ry="22" ${S}/>
      ${EYE(176, 134)}${EYE(224, 134)}
      <ellipse cx="200" cy="158" rx="12" ry="8" fill="#111827"/>
      <path d="M 186 174 Q 200 186 214 174" ${SN}/>
    `,
  },
  {
    id: 'pet_rabbit',
    category: 'pets',
    difficulty: 'easy',
    name: { ar: 'أرنب', fr: 'Lapin', en: 'Rabbit' },
    fact: {
      ar: 'للأرنب أذنان طويلتان تساعدانه على السمع جيداً وهو يحب الجزر!',
      fr: 'Le lapin a de longues oreilles et adore croquer des carottes.',
      en: 'Rabbits have long ears for super hearing and love munching crunchy carrots!',
    },
    numberHints: [
      { x: 174, y: 80, colorIndex: 8 },
      { x: 200, y: 170, colorIndex: 2 },
      { x: 200, y: 278, colorIndex: 8 },
    ],
    svgInner: `
      ${GROUND}
      <circle cx="264" cy="298" r="22" ${S}/>
      <ellipse cx="200" cy="280" rx="64" ry="56" ${S}/>
      <ellipse cx="200" cy="286" rx="36" ry="38" ${S}/>
      <ellipse cx="164" cy="338" rx="26" ry="13" ${S}/>
      <ellipse cx="236" cy="338" rx="26" ry="13" ${S}/>
      <ellipse cx="174" cy="84" rx="18" ry="54" transform="rotate(-8 174 84)" ${S}/>
      <ellipse cx="226" cy="84" rx="18" ry="54" transform="rotate(8 226 84)" ${S}/>
      <circle cx="200" cy="172" r="54" ${S}/>
      ${EYE(178, 162)}${EYE(222, 162)}
      <polygon points="192,178 208,178 200,188" fill="#111827"/>
      <path d="M 184 196 Q 200 206 216 196" ${SN}/>
    `,
  },
  {
    id: 'pet_horse',
    category: 'pets',
    difficulty: 'medium',
    name: { ar: 'حصان', fr: 'Cheval', en: 'Horse' },
    fact: {
      ar: 'الحصان سريع وقوي، ويمكنه الجري والقفز برشاقة كبيرة.',
      fr: 'Le cheval est fort et rapide, il galope avec élégance dans les prés.',
      en: 'Horses are strong and fast runners that love galloping across green fields.',
    },
    numberHints: [
      { x: 220, y: 255, colorIndex: 7 },
      { x: 155, y: 120, colorIndex: 7 },
      { x: 315, y: 250, colorIndex: 5 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 284 242 Q 334 252 325 314 Q 305 290 284 275 Z" ${S}/>
      <ellipse cx="218" cy="256" rx="76" ry="48" ${S}/>
      <rect x="156" y="288" width="22" height="64" rx="8" ${S}/>
      <rect x="256" y="288" width="22" height="64" rx="8" ${S}/>
      <path d="M 150 240 L 146 128 L 194 128 L 204 238 Z" ${S}/>
      <path d="M 190 120 Q 214 146 198 184 Q 212 204 196 228" ${S}/>
      <polygon points="140,104 134,64 162,92" ${S}/>
      <polygon points="178,104 186,64 160,92" ${S}/>
      <ellipse cx="144" cy="128" rx="46" ry="28" transform="rotate(-15 144 128)" ${S}/>
      ${EYE(156, 118, 5)}
      <circle cx="112" cy="138" r="5" fill="#111827"/>
    `,
  },
  {
    id: 'pet_cow',
    category: 'pets',
    difficulty: 'medium',
    name: { ar: 'بقرة', fr: 'Vache', en: 'Cow' },
    fact: {
      ar: 'البقرة تعيش في المزرعة وتمنحنا الحليب الطازج المفيد لنمو العظام!',
      fr: 'La vache vit à la ferme et nous donne du bon lait frais.',
      en: 'Cows live on farms and give us fresh milk that helps keep our bones strong!',
    },
    numberHints: [
      { x: 200, y: 270, colorIndex: 2 },
      { x: 200, y: 185, colorIndex: 8 },
      { x: 200, y: 215, colorIndex: 2 },
    ],
    svgInner: `
      ${GROUND}
      <ellipse cx="200" cy="272" rx="74" ry="54" ${S}/>
      <circle cx="164" cy="264" r="18" ${S}/><circle cx="236" cy="278" r="20" ${S}/>
      <rect x="148" y="302" width="26" height="50" rx="10" ${S}/>
      <rect x="226" y="302" width="26" height="50" rx="10" ${S}/>
      <path d="M 152 94 Q 134 72 152 62 Q 162 82 168 92 Z" ${S}/>
      <path d="M 248 94 Q 266 72 248 62 Q 238 82 232 92 Z" ${S}/>
      <ellipse cx="132" cy="126" rx="22" ry="12" transform="rotate(-15 132 126)" ${S}/>
      <ellipse cx="268" cy="126" rx="22" ry="12" transform="rotate(15 268 126)" ${S}/>
      <circle cx="200" cy="144" r="56" ${S}/>
      <ellipse cx="200" cy="176" rx="46" ry="28" ${S}/>
      ${EYE(176, 128)}${EYE(224, 128)}
      <circle cx="182" cy="172" r="5" fill="#111827"/><circle cx="218" cy="172" r="5" fill="#111827"/>
      <path d="M 184 188 Q 200 198 216 188" ${SN}/>
      <circle cx="200" cy="214" r="12" ${S}/>
    `,
  },
  {
    id: 'pet_sheep',
    category: 'pets',
    difficulty: 'easy',
    name: { ar: 'خروف', fr: 'Mouton', en: 'Sheep' },
    fact: {
      ar: 'يغطي جسم الخروف صوف ناعم ودافئ نصنع منه الملابس الشتوية!',
      fr: 'La laine douce du mouton sert à fabriquer des pulls bien chauds.',
      en: 'Sheep have soft, fluffy wool coats that keep them cozy and warm!',
    },
    numberHints: [
      { x: 200, y: 260, colorIndex: 2 },
      { x: 200, y: 155, colorIndex: 8 },
      { x: 200, y: 100, colorIndex: 3 },
    ],
    svgInner: `
      ${GROUND}
      <rect x="148" y="302" width="22" height="50" rx="10" ${S}/>
      <rect x="230" y="302" width="22" height="50" rx="10" ${S}/>
      <path d="M 130 250 C 100 230, 120 185, 160 192 C 175 162, 225 162, 240 192 C 280 185, 300 230, 270 250 C 292 285, 254 322, 220 308 C 200 326, 178 320, 168 308 C 134 320, 108 282, 130 250 Z" ${S}/>
      <ellipse cx="144" cy="148" rx="26" ry="13" transform="rotate(-18 144 148)" ${S}/>
      <ellipse cx="256" cy="148" rx="26" ry="13" transform="rotate(18 256 148)" ${S}/>
      <circle cx="200" cy="156" r="46" ${S}/>
      <path d="M 164 128 Q 182 104 200 116 Q 218 104 236 128 Q 220 138 200 132 Q 180 138 164 128 Z" ${S}/>
      ${EYE(182, 152, 5)}${EYE(218, 152, 5)}
      <path d="M 190 176 Q 200 186 210 176" ${SN}/>
    `,
  },
  {
    id: 'pet_goat',
    category: 'pets',
    difficulty: 'medium',
    name: { ar: 'ماعز', fr: 'Chèvre', en: 'Goat' },
    fact: {
      ar: 'الماعز متسلق ماهر يستطيع الوقوف على الصخور الجبلية بسهولة.',
      fr: 'La chèvre est une excellente grimpeuse sur les rochers de montagne.',
      en: 'Goats are amazing climbers that balance easily on steep rocky hills!',
    },
    numberHints: [
      { x: 200, y: 268, colorIndex: 7 },
      { x: 200, y: 150, colorIndex: 5 },
      { x: 165, y: 75, colorIndex: 2 },
    ],
    svgInner: `
      ${GROUND}
      <ellipse cx="208" cy="268" rx="70" ry="48" ${S}/>
      <rect x="156" y="298" width="22" height="54" rx="8" ${S}/>
      <rect x="234" y="298" width="22" height="54" rx="8" ${S}/>
      <path d="M 162 110 Q 146 66 172 56 Q 178 82 178 104 Z" ${S}/>
      <path d="M 218 110 Q 234 66 208 56 Q 202 82 202 104 Z" ${S}/>
      <ellipse cx="144" cy="134" rx="22" ry="10" transform="rotate(-20 144 134)" ${S}/>
      <ellipse cx="236" cy="134" rx="22" ry="10" transform="rotate(20 236 134)" ${S}/>
      <ellipse cx="190" cy="150" rx="44" ry="48" ${S}/>
      <path d="M 178 196 L 190 222 L 202 196 Z" ${S}/>
      ${EYE(172, 140, 5)}${EYE(208, 140, 5)}
      <path d="M 180 174 Q 190 184 200 174" ${SN}/>
    `,
  },
  {
    id: 'pet_hamster',
    category: 'pets',
    difficulty: 'easy',
    name: { ar: 'هامستر', fr: 'Hamster', en: 'Hamster' },
    fact: {
      ar: 'الهامستر الصغير يحمل البذور اللذيذة في خدّيه المنتفخين!',
      fr: 'Le petit hamster transporte ses graines dans ses joues toutes rondes.',
      en: 'Cute little hamsters carry yummy seeds inside their puffy cheeks!',
    },
    numberHints: [
      { x: 200, y: 150, colorIndex: 5 },
      { x: 200, y: 270, colorIndex: 2 },
      { x: 155, y: 170, colorIndex: 8 },
    ],
    svgInner: `
      ${GROUND}
      <ellipse cx="200" cy="268" rx="74" ry="64" ${S}/>
      <ellipse cx="200" cy="276" rx="44" ry="44" ${S}/>
      <ellipse cx="152" cy="332" rx="20" ry="12" ${S}/>
      <ellipse cx="248" cy="332" rx="20" ry="12" ${S}/>
      <circle cx="144" cy="108" r="22" ${S}/><circle cx="256" cy="108" r="22" ${S}/>
      <ellipse cx="200" cy="160" rx="70" ry="58" ${S}/>
      <circle cx="154" cy="176" r="22" ${S}/><circle cx="246" cy="176" r="22" ${S}/>
      ${EYE(176, 144)}${EYE(224, 144)}
      <polygon points="194,162 206,162 200,170" fill="#111827"/>
      <path d="M 186 180 Q 200 188 214 180" ${SN}/>
    `,
  },
  {
    id: 'pet_pig',
    category: 'pets',
    difficulty: 'easy',
    name: { ar: 'خنزير صغير', fr: 'Cochon', en: 'Piggy' },
    fact: {
      ar: 'الخنزير الوردي الصغير يحب اللعب في الحظيرة وهو ذكي جداً!',
      fr: 'Le petit cochon rose de la ferme est très malin et joueur.',
      en: 'Farm piggies are super smart and love playing outdoors in the sunshine!',
    },
    numberHints: [
      { x: 200, y: 270, colorIndex: 8 },
      { x: 200, y: 145, colorIndex: 8 },
      { x: 200, y: 174, colorIndex: 1 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 268 265 Q 305 250 296 232 Q 284 226 286 244 Q 294 256 312 248" ${SN}/>
      <ellipse cx="200" cy="272" rx="74" ry="56" ${S}/>
      <rect x="148" y="302" width="26" height="50" rx="10" ${S}/>
      <rect x="226" y="302" width="26" height="50" rx="10" ${S}/>
      <polygon points="140,122 146,72 182,102" ${S}/>
      <polygon points="260,122 254,72 218,102" ${S}/>
      <circle cx="200" cy="148" r="60" ${S}/>
      <ellipse cx="200" cy="168" rx="28" ry="20" ${S}/>
      <circle cx="190" cy="168" r="5" fill="#111827"/><circle cx="210" cy="168" r="5" fill="#111827"/>
      ${EYE(174, 134)}${EYE(226, 134)}
    `,
  },
  {
    id: 'pet_donkey',
    category: 'pets',
    difficulty: 'medium',
    name: { ar: 'حمار', fr: 'Âne', en: 'Donkey' },
    fact: {
      ar: 'الحمار حيوان صبور وقوي يساعد المزارعين في حمل السلال والمحاصيل.',
      fr: 'L’âne est très patient et aide les fermiers à porter des paniers.',
      en: 'Donkeys are gentle, patient helpers on the farm with very long ears!',
    },
    numberHints: [
      { x: 205, y: 268, colorIndex: 3 },
      { x: 185, y: 155, colorIndex: 3 },
      { x: 185, y: 190, colorIndex: 2 },
    ],
    svgInner: `
      ${GROUND}
      <ellipse cx="208" cy="272" rx="70" ry="48" ${S}/>
      <rect x="156" y="300" width="22" height="52" rx="8" ${S}/>
      <rect x="234" y="300" width="22" height="52" rx="8" ${S}/>
      <ellipse cx="164" cy="84" rx="16" ry="50" transform="rotate(-12 164 84)" ${S}/>
      <ellipse cx="222" cy="84" rx="16" ry="50" transform="rotate(12 222 84)" ${S}/>
      <ellipse cx="193" cy="156" rx="46" ry="50" ${S}/>
      <ellipse cx="193" cy="184" rx="34" ry="24" ${S}/>
      ${EYE(174, 140, 5)}${EYE(212, 140, 5)}
      <path d="M 180 192 Q 193 202 206 192" ${SN}/>
    `,
  },

  // ==========================================
  // 3. BIRDS (10 pages)
  // ==========================================
  {
    id: 'bird_sparrow',
    category: 'birds',
    difficulty: 'easy',
    name: { ar: 'عصفور', fr: 'Moineau', en: 'Sparrow' },
    fact: {
      ar: 'العصفور الصغير يغرد بألحان جميلة كل صباح فوق أغصان الشجر!',
      fr: 'Le petit moineau chante de jolies mélodies chaque matin sur les branches.',
      en: 'Little sparrows sing cheerful songs every morning from the tree branches!',
    },
    numberHints: [
      { x: 195, y: 205, colorIndex: 7 },
      { x: 200, y: 225, colorIndex: 2 },
      { x: 112, y: 155, colorIndex: 5 },
    ],
    svgInner: `
      <path d="M 40 310 Q 200 290 360 315" ${SN}/>
      <line x1="184" y1="264" x2="184" y2="300" ${SN}/>
      <line x1="216" y1="264" x2="216" y2="300" ${SN}/>
      <polygon points="245,208 328,176 318,224" ${S}/>
      <ellipse cx="196" cy="212" rx="68" ry="56" ${S}/>
      <ellipse cx="212" cy="212" rx="40" ry="28" ${S}/>
      <circle cx="156" cy="148" r="44" ${S}/>
      <polygon points="114,148 84,158 114,168" ${S}/>
      ${EYE(146, 140)}
    `,
  },
  {
    id: 'bird_parrot',
    category: 'birds',
    difficulty: 'medium',
    name: { ar: 'ببغاء', fr: 'Perroquet', en: 'Parrot' },
    fact: {
      ar: 'الببغاء يتميز بألوانه الزاهية ويمكنه تقليد بعض الكلمات والأصوات!',
      fr: 'Le perroquet a des plumes multicolores et peut répéter des mots.',
      en: 'Parrots have bright, colorful feathers and can even mimic words!',
    },
    numberHints: [
      { x: 195, y: 135, colorIndex: 1 },
      { x: 215, y: 230, colorIndex: 3 },
      { x: 136, y: 145, colorIndex: 2 },
    ],
    svgInner: `
      <path d="M 60 326 L 340 326" ${SN}/>
      <path d="M 192 288 L 180 374 L 210 374 L 218 288 Z" ${S}/>
      <ellipse cx="204" cy="226" rx="54" ry="70" ${S}/>
      <ellipse cx="222" cy="232" rx="34" ry="52" ${S}/>
      <circle cx="195" cy="134" r="46" ${S}/>
      <path d="M 150 130 Q 112 132 118 166 Q 134 156 150 156 Z" ${S}/>
      <circle cx="182" cy="126" r="18" ${S}/>
      ${EYE(182, 126, 5)}
      <path d="M 180 310 Q 184 328 196 326" ${SN}/>
      <path d="M 218 310 Q 222 328 232 326" ${SN}/>
    `,
  },
  {
    id: 'bird_duck',
    category: 'birds',
    difficulty: 'easy',
    name: { ar: 'بطة', fr: 'Canard', en: 'Duck' },
    fact: {
      ar: 'البطة تسبح بسعادة في البحيرة وريشها لا يبتل بالماء أبداً!',
      fr: 'Le canard nage joyeusement sur l’eau grâce à ses plumes imperméables.',
      en: 'Ducks love swimming in ponds and have waterproof feathers!',
    },
    numberHints: [
      { x: 215, y: 230, colorIndex: 2 },
      { x: 148, y: 132, colorIndex: 2 },
      { x: 95, y: 142, colorIndex: 5 },
    ],
    svgInner: `
      <path d="M 40 312 Q 90 296 140 312 T 240 312 T 340 312" ${SN}/>
      <ellipse cx="216" cy="242" rx="84" ry="54" ${S}/>
      <ellipse cx="228" cy="242" rx="48" ry="28" ${S}/>
      <path d="M 142 222 Q 134 154 152 132 L 182 146 Q 178 194 196 226 Z" ${S}/>
      <circle cx="156" cy="128" r="38" ${S}/>
      <ellipse cx="106" cy="138" rx="28" ry="12" ${S}/>
      ${EYE(148, 120)}
    `,
  },
  {
    id: 'bird_chicken',
    category: 'birds',
    difficulty: 'easy',
    name: { ar: 'دجاجة', fr: 'Poule', en: 'Chicken' },
    fact: {
      ar: 'الدجاجة تعيش في المزرعة وتضع البيض الطازج المفيد كل صباح.',
      fr: 'La poule de la ferme pond des œufs frais tous les matins.',
      en: 'Farm chickens cluck happily and lay fresh eggs in cozy nests!',
    },
    numberHints: [
      { x: 205, y: 238, colorIndex: 2 },
      { x: 158, y: 80, colorIndex: 1 },
      { x: 108, y: 154, colorIndex: 5 },
    ],
    svgInner: `
      ${GROUND}
      <line x1="186" y1="294" x2="186" y2="346" ${SN}/><line x1="224" y1="294" x2="224" y2="346" ${SN}/>
      <path d="M 272 220 Q 326 176 312 246 Z" ${S}/>
      <ellipse cx="208" cy="242" rx="76" ry="58" ${S}/>
      <ellipse cx="218" cy="246" rx="44" ry="28" ${S}/>
      <path d="M 136 106 C 134 74, 154 70, 162 88 C 174 68, 194 76, 186 106 Z" ${S}/>
      <circle cx="160" cy="144" r="44" ${S}/>
      <polygon points="118,144 88,154 118,164" ${S}/>
      <ellipse cx="144" cy="178" rx="11" ry="14" ${S}/>
      ${EYE(148, 136)}
    `,
  },
  {
    id: 'bird_peacock',
    category: 'birds',
    difficulty: 'advanced',
    name: { ar: 'طاووس', fr: 'Paon', en: 'Peacock' },
    fact: {
      ar: 'الطاووس يفتح ذيله الكبير مثل المروحة ليُظهر ألوانه الساحرة!',
      fr: 'Le paon déploie sa grande roue de plumes bleues et vertes.',
      en: 'Peacocks fan out their giant tail feathers covered in colorful eye spots!',
    },
    numberHints: [
      { x: 200, y: 260, colorIndex: 3 },
      { x: 112, y: 150, colorIndex: 4 },
      { x: 288, y: 150, colorIndex: 3 },
    ],
    svgInner: `
      ${GROUND}
      <circle cx="200" cy="194" r="144" ${S}/>
      <circle cx="105" cy="142" r="20" ${S}/><circle cx="148" cy="92" r="20" ${S}/>
      <circle cx="200" cy="76" r="20" ${S}/><circle cx="252" cy="92" r="20" ${S}/>
      <circle cx="295" cy="142" r="20" ${S}/><circle cx="88" cy="202" r="20" ${S}/>
      <circle cx="312" cy="202" r="20" ${S}/>
      <ellipse cx="200" cy="264" rx="44" ry="54" ${S}/>
      <path d="M 184 226 L 188 158 L 212 158 L 216 226 Z" ${S}/>
      <circle cx="200" cy="154" r="28" ${S}/>
      <line x1="190" y1="126" x2="182" y2="108" ${SN}/><circle cx="182" cy="106" r="5" ${S}/>
      <line x1="200" y1="126" x2="200" y2="104" ${SN}/><circle cx="200" cy="102" r="5" ${S}/>
      <line x1="210" y1="126" x2="218" y2="108" ${SN}/><circle cx="218" cy="106" r="5" ${S}/>
      ${EYE(190, 150, 4)}${EYE(210, 150, 4)}
      <polygon points="194,162 206,162 200,174" ${S}/>
      <line x1="186" y1="318" x2="186" y2="350" ${SN}/><line x1="214" y1="318" x2="214" y2="350" ${SN}/>
    `,
  },
  {
    id: 'bird_eagle',
    category: 'birds',
    difficulty: 'medium',
    name: { ar: 'نسر', fr: 'Aigle', en: 'Eagle' },
    fact: {
      ar: 'النسر يطير عالياً في السماء ويمتلك نظراً حاداً يرى به من بعيد.',
      fr: 'L’aigle vole très haut dans le ciel avec sa vue perçante.',
      en: 'Eagles soar high in the sky and have super sharp eyesight!',
    },
    numberHints: [
      { x: 200, y: 120, colorIndex: 2 },
      { x: 200, y: 245, colorIndex: 7 },
      { x: 96, y: 196, colorIndex: 7 },
    ],
    svgInner: `
      <path d="M 155 205 Q 72 145 48 195 Q 84 235 152 246 Z" ${S}/>
      <path d="M 245 205 Q 328 145 352 195 Q 316 235 248 246 Z" ${S}/>
      <polygon points="175,300 225,300 238,348 162,348" ${S}/>
      <ellipse cx="200" cy="242" rx="52" ry="68" ${S}/>
      <circle cx="200" cy="134" r="46" ${S}/>
      <path d="M 192 142 Q 218 140 224 166 Q 204 160 192 162 Z" ${S}/>
      ${EYE(182, 128, 5)}
    `,
  },
  {
    id: 'bird_owl',
    category: 'birds',
    difficulty: 'medium',
    name: { ar: 'بومة', fr: 'Hibou', en: 'Owl' },
    fact: {
      ar: 'البومة طائر حكيم ينشط ليلاً وتستطيع تدوير رأسها بشكل مذهل!',
      fr: 'Le hibou voit très bien la nuit grâce à ses grands yeux ronds.',
      en: 'Owls have big round eyes that help them see clearly in the dark night!',
    },
    numberHints: [
      { x: 200, y: 145, colorIndex: 7 },
      { x: 200, y: 255, colorIndex: 5 },
      { x: 130, y: 245, colorIndex: 7 },
    ],
    svgInner: `
      <path d="M 40 315 L 360 315" ${SN}/>
      <polygon points="140,120 128,74 172,102" ${S}/>
      <polygon points="260,120 272,74 228,102" ${S}/>
      <ellipse cx="200" cy="238" rx="76" ry="74" ${S}/>
      <ellipse cx="132" cy="242" rx="26" ry="52" transform="rotate(14 132 242)" ${S}/>
      <ellipse cx="268" cy="242" rx="26" ry="52" transform="rotate(-14 268 242)" ${S}/>
      <ellipse cx="200" cy="254" rx="46" ry="44" ${S}/>
      <circle cx="200" cy="146" r="58" ${S}/>
      <circle cx="174" cy="142" r="22" ${S}/><circle cx="226" cy="142" r="22" ${S}/>
      ${EYE(174, 142)}${EYE(226, 142)}
      <polygon points="190,156 210,156 200,174" ${S}/>
    `,
  },
  {
    id: 'bird_flamingo',
    category: 'birds',
    difficulty: 'medium',
    name: { ar: 'فلامنغو', fr: 'Flamant rose', en: 'Flamingo' },
    fact: {
      ar: 'الفلامنغو طائر جميل يقف غالباً على ساق واحدة ولونه وردي زاهٍ.',
      fr: 'Le flamant rose tient souvent en équilibre sur une seule patte !',
      en: 'Flamingos have bright pink feathers and love standing on one long leg!',
    },
    numberHints: [
      { x: 215, y: 218, colorIndex: 8 },
      { x: 152, y: 102, colorIndex: 8 },
      { x: 112, y: 114, colorIndex: 5 },
    ],
    svgInner: `
      <path d="M 60 352 Q 200 342 340 352" ${SN}/>
      <line x1="204" y1="254" x2="204" y2="348" ${SN}/>
      <path d="M 222 254 L 222 296 L 194 282" ${SN}/>
      <ellipse cx="218" cy="222" rx="64" ry="42" ${S}/>
      <ellipse cx="228" cy="222" rx="38" ry="22" ${S}/>
      <path d="M 164 214 Q 130 165 148 112 Q 160 94 176 112 Q 158 158 186 204 Z" ${S}/>
      <circle cx="154" cy="106" r="24" ${S}/>
      <path d="M 132 106 Q 104 106 108 134 Q 124 126 134 122 Z" ${S}/>
      ${EYE(148, 102, 4)}
    `,
  },
  {
    id: 'bird_penguin',
    category: 'birds',
    difficulty: 'easy',
    name: { ar: 'بطريق', fr: 'Pingouin', en: 'Penguin' },
    fact: {
      ar: 'البطريق يعيش في المناطق الثلجية ويسبح في الماء بسرعة مدهشة!',
      fr: 'Le pingouin vit sur la banquise et nage comme un champion.',
      en: 'Penguins live in snowy places and are super fast swimmers!',
    },
    numberHints: [
      { x: 200, y: 245, colorIndex: 3 },
      { x: 200, y: 115, colorIndex: 6 },
      { x: 200, y: 158, colorIndex: 5 },
    ],
    svgInner: `
      ${GROUND}
      <ellipse cx="164" cy="342" rx="26" ry="12" ${S}/>
      <ellipse cx="236" cy="342" rx="26" ry="12" ${S}/>
      <ellipse cx="122" cy="240" rx="24" ry="52" transform="rotate(24 122 240)" ${S}/>
      <ellipse cx="278" cy="240" rx="24" ry="52" transform="rotate(-24 278 240)" ${S}/>
      <ellipse cx="200" cy="238" rx="74" ry="96" ${S}/>
      <ellipse cx="200" cy="252" rx="48" ry="68" ${S}/>
      <circle cx="200" cy="136" r="54" ${S}/>
      <ellipse cx="200" cy="146" rx="40" ry="34" ${S}/>
      ${EYE(182, 134)}${EYE(218, 134)}
      <polygon points="186,152 214,152 200,170" ${S}/>
    `,
  },
  {
    id: 'bird_swan',
    category: 'birds',
    difficulty: 'medium',
    name: { ar: 'بجعة', fr: 'Cygne', en: 'Swan' },
    fact: {
      ar: 'البجعة تسبح برشاقة فوق البحيرات الهادئة ولها عنق طويل أنيق.',
      fr: 'Le cygne glisse gracieusement sur le lac avec son long cou courbe.',
      en: 'Swans glide gracefully across calm lakes with their curved, elegant necks.',
    },
    numberHints: [
      { x: 222, y: 242, colorIndex: 2 },
      { x: 146, y: 112, colorIndex: 2 },
      { x: 108, y: 122, colorIndex: 5 },
    ],
    svgInner: `
      <path d="M 40 318 Q 100 302 160 318 T 280 318 T 360 318" ${SN}/>
      <path d="M 140 245 Q 230 165 316 238 Q 290 296 196 296 Q 134 296 140 245 Z" ${S}/>
      <path d="M 192 246 Q 246 218 292 244 Q 258 276 198 272 Z" ${S}/>
      <path d="M 152 252 Q 112 184 136 118 Q 150 94 170 114 Q 148 164 182 238 Z" ${S}/>
      <circle cx="152" cy="114" r="26" ${S}/>
      <polygon points="126,112 96,124 126,130" ${S}/>
      ${EYE(146, 110, 4)}
    `,
  },

  // ==========================================
  // 4. SEA CREATURES (10 pages)
  // ==========================================
  {
    id: 'sea_fish',
    category: 'sea',
    difficulty: 'easy',
    name: { ar: 'سمكة المهرج', fr: 'Poisson-clown', en: 'Clownfish' },
    fact: {
      ar: 'تعيش أسماك المهرج بين الشعاب المرجانية بألوان برتقالية وبيضاء جميلة!',
      fr: 'Le poisson-clown vit dans les récifs coralliens avec ses belles rayures.',
      en: 'Clownfish live among colorful coral reefs and have bright stripes!',
    },
    numberHints: [
      { x: 185, y: 200, colorIndex: 5 },
      { x: 245, y: 200, colorIndex: 2 },
      { x: 318, y: 200, colorIndex: 5 },
    ],
    svgInner: `
      <circle cx="72" cy="126" r="12" ${S}/><circle cx="56" cy="90" r="8" ${S}/>
      <path d="M 164 148 Q 186 98 228 134 Z" ${S}/>
      <path d="M 276 200 L 340 144 Q 354 200 340 256 Z" ${S}/>
      <ellipse cx="194" cy="200" rx="92" ry="62" ${S}/>
      <path d="M 166 140 Q 154 200 166 260" ${SN}/>
      <path d="M 218 142 Q 206 200 218 258" ${SN}/>
      ${EYE(136, 186)}
      <path d="M 110 216 Q 124 226 138 214" ${SN}/>
    `,
  },
  {
    id: 'sea_dolphin',
    category: 'sea',
    difficulty: 'easy',
    name: { ar: 'دولفين', fr: 'Dauphin', en: 'Dolphin' },
    fact: {
      ar: 'الدولفين ذكي وودود جداً ويقفز فوق أمواج البحر بفرح!',
      fr: 'Le dauphin est très intelligent et adore sauter au-dessus des vagues.',
      en: 'Dolphins are super smart and friendly, and love leaping above the waves!',
    },
    numberHints: [
      { x: 196, y: 186, colorIndex: 3 },
      { x: 200, y: 230, colorIndex: 2 },
      { x: 222, y: 112, colorIndex: 3 },
    ],
    svgInner: `
      <path d="M 30 315 Q 90 295 150 315 T 270 315 T 370 315" ${SN}/>
      <path d="M 214 134 Q 246 86 254 128 Q 244 148 232 152 Z" ${S}/>
      <path d="M 88 218 Q 112 134 218 134 Q 294 134 322 246 Q 354 240 364 264 Q 326 276 308 264 Q 292 292 268 296 Q 284 268 286 246 Q 242 222 178 232 Q 134 242 96 242 Q 66 242 64 224 Z" ${S}/>
      <path d="M 164 230 Q 158 274 188 276 Q 194 248 188 228 Z" ${S}/>
      ${EYE(126, 198, 5)}
      <path d="M 80 228 Q 98 234 114 226" ${SN}/>
    `,
  },
  {
    id: 'sea_turtle',
    category: 'sea',
    difficulty: 'medium',
    name: { ar: 'سلحفاة بحرية', fr: 'Tortue de mer', en: 'Sea Turtle' },
    fact: {
      ar: 'السلحفاة البحرية تسبح مسافات طويلة بفضل زعانفها القوية وصدفتها الصلبة.',
      fr: 'La tortue marine voyage loin dans l’océan avec sa belle carapace.',
      en: 'Sea turtles glide smoothly through the ocean using their big flippers!',
    },
    numberHints: [
      { x: 185, y: 205, colorIndex: 4 },
      { x: 112, y: 120, colorIndex: 4 },
      { x: 185, y: 165, colorIndex: 2 },
    ],
    svgInner: `
      <ellipse cx="144" cy="124" rx="22" ry="44" transform="rotate(-40 144 124)" ${S}/>
      <ellipse cx="144" cy="286" rx="22" ry="44" transform="rotate(40 144 286)" ${S}/>
      <ellipse cx="242" cy="144" rx="16" ry="30" transform="rotate(35 242 144)" ${S}/>
      <ellipse cx="242" cy="266" rx="16" ry="30" transform="rotate(-35 242 266)" ${S}/>
      <ellipse cx="102" cy="205" rx="38" ry="28" ${S}/>
      ${EYE(92, 194, 4)}${EYE(92, 216, 4)}
      <ellipse cx="192" cy="205" rx="76" ry="64" ${S}/>
      <polygon points="164,180 202,172 222,205 202,238 164,230 148,205" ${S}/>
      <line x1="164" y1="180" x2="146" y2="152" ${SN}/>
      <line x1="202" y1="172" x2="220" y2="146" ${SN}/>
      <line x1="222" y1="205" x2="266" y2="205" ${SN}/>
      <line x1="202" y1="238" x2="220" y2="264" ${SN}/>
      <line x1="164" y1="230" x2="146" y2="258" ${SN}/>
    `,
  },
  {
    id: 'sea_octopus',
    category: 'sea',
    difficulty: 'medium',
    name: { ar: 'أخطبوط', fr: 'Pieuvre', en: 'Octopus' },
    fact: {
      ar: 'للأخطبوط ثمانية أذرع مرنة وذكاء مدهش في استكشاف قاع البحر!',
      fr: 'La pieuvre a huit tentacules souples et explore le fond des mers.',
      en: 'Octopuses have eight wiggly arms and are among the smartest sea creatures!',
    },
    numberHints: [
      { x: 200, y: 135, colorIndex: 6 },
      { x: 112, y: 270, colorIndex: 8 },
      { x: 288, y: 270, colorIndex: 6 },
    ],
    svgInner: `
      <path d="M 150 225 Q 92 246 82 296 Q 78 320 98 318 Q 112 316 112 294 Q 114 268 158 248 Z" ${S}/>
      <path d="M 172 232 Q 134 278 142 332 Q 146 350 164 344 Q 174 334 166 312 Q 162 284 188 244 Z" ${S}/>
      <path d="M 228 232 Q 266 278 258 332 Q 254 350 236 344 Q 226 334 234 312 Q 238 284 212 244 Z" ${S}/>
      <path d="M 250 225 Q 308 246 318 296 Q 322 320 302 318 Q 288 316 288 294 Q 286 268 242 248 Z" ${S}/>
      <circle cx="200" cy="154" r="76" ${S}/>
      ${EYE(172, 152, 7)}${EYE(228, 152, 7)}
      <path d="M 180 184 Q 200 202 220 184" ${SN}/>
      <circle cx="152" cy="112" r="10" ${S}/><circle cx="242" cy="118" r="12" ${S}/>
    `,
  },
  {
    id: 'sea_whale',
    category: 'sea',
    difficulty: 'easy',
    name: { ar: 'حوت', fr: 'Baleine', en: 'Whale' },
    fact: {
      ar: 'الحوت الأزرق هو أكبر حيوان على كوكب الأرض ويغني بأصوات عميقة في المحيط.',
      fr: 'La baleine bleue est le plus grand animal de la planète.',
      en: 'Blue whales are the largest animals on Earth and sing songs across the ocean!',
    },
    numberHints: [
      { x: 175, y: 205, colorIndex: 3 },
      { x: 165, y: 255, colorIndex: 2 },
      { x: 200, y: 95, colorIndex: 3 },
    ],
    svgInner: `
      <path d="M 30 305 Q 90 290 150 305 T 270 305 T 370 305" ${SN}/>
      <path d="M 186 128 Q 166 84 142 94" ${SN}/><path d="M 196 128 Q 216 84 240 94" ${SN}/>
      <path d="M 80 220 C 80 140, 224 128, 260 198 C 276 230, 304 226, 326 196 C 344 176, 360 194, 342 220 C 358 232, 346 254, 322 238 C 296 268, 242 276, 174 276 C 102 276, 80 250, 80 220 Z" ${S}/>
      <path d="M 96 244 Q 158 242 222 268 Q 152 280 96 244 Z" ${S}/>
      ${EYE(124, 210)}
      <path d="M 88 228 Q 108 240 128 228" ${SN}/>
    `,
  },
  {
    id: 'sea_starfish',
    category: 'sea',
    difficulty: 'easy',
    name: { ar: 'نجم البحر', fr: 'Étoile de mer', en: 'Starfish' },
    fact: {
      ar: 'لنجم البحر خمس أذرع ناعمة ويعيش في أعماق البحار الصافية.',
      fr: 'L’étoile de mer possède cinq bras et vit au fond des océans.',
      en: 'Starfish usually have five arms and love resting on sunny ocean floors!',
    },
    numberHints: [
      { x: 200, y: 200, colorIndex: 5 },
      { x: 200, y: 112, colorIndex: 2 },
      { x: 142, y: 248, colorIndex: 8 },
    ],
    svgInner: `
      <path d="M 200 60 Q 224 128 244 148 Q 318 148 340 166 Q 282 212 272 238 Q 302 310 286 332 Q 222 292 200 284 Q 178 292 114 332 Q 98 310 128 238 Q 118 212 60 166 Q 82 148 156 148 Q 176 128 200 60 Z" ${S}/>
      ${EYE(178, 192)}${EYE(222, 192)}
      <path d="M 184 218 Q 200 232 216 218" ${SN}/>
      <circle cx="200" cy="116" r="8" ${S}/><circle cx="116" cy="176" r="8" ${S}/><circle cx="284" cy="176" r="8" ${S}/>
      <circle cx="144" cy="276" r="8" ${S}/><circle cx="256" cy="276" r="8" ${S}/>
    `,
  },
  {
    id: 'sea_crab',
    category: 'sea',
    difficulty: 'medium',
    name: { ar: 'سلطعون', fr: 'Crabe', en: 'Crab' },
    fact: {
      ar: 'يمشي السلطعون بشكل جانبي على شاطئ البحر وله مخلبان قويان!',
      fr: 'Le crabe marche sur le côté sur la plage grâce à ses pattes.',
      en: 'Crabs walk sideways along sandy beaches and have two big claws!',
    },
    numberHints: [
      { x: 200, y: 235, colorIndex: 1 },
      { x: 108, y: 120, colorIndex: 5 },
      { x: 292, y: 120, colorIndex: 5 },
    ],
    svgInner: `
      ${GROUND}
      <path d="M 134 222 L 74 198 L 62 222" ${SN}/><path d="M 134 246 L 68 248 L 58 274" ${SN}/><path d="M 142 268 L 86 288 L 78 312" ${SN}/>
      <path d="M 266 222 L 326 198 L 338 222" ${SN}/><path d="M 266 246 L 332 248 L 342 274" ${SN}/><path d="M 258 268 L 314 288 L 322 312" ${SN}/>
      <path d="M 148 192 Q 112 162 112 132" ${SN}/><path d="M 252 192 Q 288 162 288 132" ${SN}/>
      <path d="M 110 138 C 72 132, 76 80, 108 86 L 106 112 L 130 96 C 148 112, 134 142, 110 138 Z" ${S}/>
      <path d="M 290 138 C 328 132, 324 80, 292 86 L 294 112 L 270 96 C 252 112, 266 142, 290 138 Z" ${S}/>
      <line x1="176" y1="184" x2="172" y2="148" ${SN}/><line x1="224" y1="184" x2="228" y2="148" ${SN}/>
      <ellipse cx="200" cy="236" rx="76" ry="54" ${S}/>
      ${EYE(170, 140, 7)}${EYE(230, 140, 7)}
      <path d="M 176 238 Q 200 256 224 238" ${SN}/>
    `,
  },
  {
    id: 'sea_seahorse',
    category: 'sea',
    difficulty: 'medium',
    name: { ar: 'فرس البحر', fr: 'Hippocampe', en: 'Seahorse' },
    fact: {
      ar: 'فرس البحر يسبح واقفاً ويمسك بالأعشاب البحرية بذيله الملتف!',
      fr: 'L’hippocampe nage tout droit et s’accroche aux algues avec sa queue.',
      en: 'Seahorses swim upright and curl their tails around sea grass!',
    },
    numberHints: [
      { x: 205, y: 215, colorIndex: 5 },
      { x: 185, y: 120, colorIndex: 2 },
      { x: 245, y: 215, colorIndex: 3 },
    ],
    svgInner: `
      <path d="M 232 192 Q 278 192 272 232 Q 252 248 232 238 Z" ${S}/>
      <path d="M 188 86 L 176 64 L 200 74 L 214 58 L 218 82 Z" ${S}/>
      <path d="M 188 84 C 154 84, 148 118, 134 122 L 110 126 L 110 140 L 146 140 C 170 140, 172 178, 168 206 C 164 246, 194 274, 214 294 C 232 314, 218 342, 196 338 C 178 334, 182 312, 198 312 C 206 312, 206 322, 198 324 C 172 326, 160 356, 196 360 C 242 364, 260 314, 236 276 C 218 248, 240 212, 232 162 C 228 124, 224 84, 188 84 Z" ${S}/>
      ${EYE(176, 114, 5)}
      <path d="M 182 186 L 218 186 M 176 210 L 222 210 M 182 234 L 216 234" ${SN}/>
    `,
  },
  {
    id: 'sea_jellyfish',
    category: 'sea',
    difficulty: 'easy',
    name: { ar: 'قنديل البحر', fr: 'Méduse', en: 'Jellyfish' },
    fact: {
      ar: 'قنديل البحر يسبح برشاقة مثل المظلة المضيئة في أعماق المحيط!',
      fr: 'La méduse flotte doucement comme un joli parapluie transparent.',
      en: 'Jellyfish float gracefully through the ocean like glowing underwater umbrellas!',
    },
    numberHints: [
      { x: 200, y: 145, colorIndex: 8 },
      { x: 165, y: 120, colorIndex: 6 },
      { x: 200, y: 270, colorIndex: 3 },
    ],
    svgInner: `
      <path d="M 142 192 Q 124 252 144 300 Q 158 334 142 356" ${SN}/>
      <path d="M 178 194 Q 194 252 174 304 Q 162 336 180 356" ${SN}/>
      <path d="M 222 194 Q 206 252 226 304 Q 238 336 220 356" ${SN}/>
      <path d="M 258 192 Q 276 252 256 300 Q 242 334 258 356" ${SN}/>
      <path d="M 100 184 C 100 84, 300 84, 300 184 C 275 198, 250 180, 225 194 C 200 180, 175 198, 150 186 C 125 198, 100 184, 100 184 Z" ${S}/>
      <circle cx="152" cy="126" r="12" ${S}/><circle cx="248" cy="126" r="12" ${S}/>
      ${EYE(176, 152, 5)}${EYE(224, 152, 5)}
      <path d="M 188 168 Q 200 176 212 168" ${SN}/>
    `,
  },
  {
    id: 'sea_shark',
    category: 'sea',
    difficulty: 'medium',
    name: { ar: 'قرش لطيف', fr: 'Requin', en: 'Friendly Shark' },
    fact: {
      ar: 'القرش سباح محيطات سريع يساعد في الحفاظ على توازن البحار!',
      fr: 'Le requin est un nageur rapide qui protège l’équilibre des océans.',
      en: 'Sharks are super-fast ocean swimmers that help keep the seas healthy!',
    },
    numberHints: [
      { x: 185, y: 195, colorIndex: 3 },
      { x: 170, y: 242, colorIndex: 2 },
      { x: 205, y: 112, colorIndex: 3 },
    ],
    svgInner: `
      <path d="M 176 154 Q 204 76 226 148 Z" ${S}/>
      <path d="M 86 212 C 110 144, 240 134, 294 202 L 352 154 Q 340 212 352 268 L 294 222 C 236 276, 106 270, 86 212 Z" ${S}/>
      <path d="M 90 222 Q 168 232 246 248 Q 164 274 90 222 Z" ${S}/>
      <path d="M 178 242 Q 170 294 204 294 Q 208 262 204 238 Z" ${S}/>
      ${EYE(132, 194, 5)}
      <path d="M 102 222 Q 124 236 148 220" ${SN}/>
      <path d="M 162 194 L 162 214 M 174 194 L 174 214" ${SN}/>
    `,
  },

  // ==========================================
  // 5. FRUITS (10 pages)
  // ==========================================
  {
    id: 'fruit_apple',
    category: 'fruits',
    difficulty: 'easy',
    name: { ar: 'تفاحة', fr: 'Pomme', en: 'Apple' },
    fact: {
      ar: 'التفاحة فاكهة لذيذة ومقرمشة تمنحنا الطاقة والفيتامينات!',
      fr: 'La pomme est un fruit croquant plein de vitamines.',
      en: 'Apples are crunchy, sweet fruits packed with vitamins to keep us healthy!',
    },
    numberHints: [
      { x: 200, y: 225, colorIndex: 1 },
      { x: 244, y: 98, colorIndex: 4 },
      { x: 198, y: 96, colorIndex: 7 },
    ],
    svgInner: `
      <path d="M 196 128 Q 196 78 212 68" ${SN}/>
      <path d="M 204 106 Q 252 66 278 96 Q 248 134 204 106 Z" ${S}/>
      <path d="M 200 132 C 154 114, 96 142, 98 222 C 100 302, 154 342, 186 330 C 195 326, 205 326, 214 330 C 246 342, 300 302, 302 222 C 304 142, 246 114, 200 132 Z" ${S}/>
      ${EYE(170, 214)}${EYE(230, 214)}
      <path d="M 182 246 Q 200 264 218 246" ${SN}/>
    `,
  },
  {
    id: 'fruit_banana',
    category: 'fruits',
    difficulty: 'easy',
    name: { ar: 'موزة', fr: 'Banane', en: 'Banana' },
    fact: {
      ar: 'الموز أصفر وناعم ويمنح الجسم طاقة سريعة للعب والجري!',
      fr: 'La banane donne beaucoup d’énergie pour jouer et courir.',
      en: 'Bananas are bright yellow and give you quick energy for playtime!',
    },
    numberHints: [
      { x: 205, y: 215, colorIndex: 2 },
      { x: 240, y: 255, colorIndex: 2 },
      { x: 266, y: 92, colorIndex: 7 },
    ],
    svgInner: `
      <path d="M 264 80 C 296 178, 224 294, 88 286 C 72 284, 70 266, 86 258 C 178 246, 232 164, 244 82 Z" ${S}/>
      <path d="M 284 108 C 318 206, 246 322, 110 314 C 94 312, 92 294, 108 286 C 200 274, 254 192, 266 110 Z" ${S}/>
      <rect x="242" y="64" width="24" height="24" rx="6" ${S}/>
    `,
  },
  {
    id: 'fruit_orange',
    category: 'fruits',
    difficulty: 'easy',
    name: { ar: 'برتقالة', fr: 'Orange', en: 'Orange' },
    fact: {
      ar: 'البرتقال غني بفيتامين C الذي يحمي أجسامنا ويزيد نشاطنا!',
      fr: 'L’orange est pleine de vitamine C pour rester en pleine forme.',
      en: 'Oranges are juicy and full of Vitamin C to keep us healthy and strong!',
    },
    numberHints: [
      { x: 200, y: 225, colorIndex: 5 },
      { x: 242, y: 100, colorIndex: 4 },
    ],
    svgInner: `
      <line x1="200" y1="122" x2="200" y2="76" ${SN}/>
      <path d="M 202 104 Q 254 68 278 102 Q 242 134 202 104 Z" ${S}/>
      <circle cx="200" cy="226" r="108" ${S}/>
      ${EYE(168, 214)}${EYE(232, 214)}
      <path d="M 182 246 Q 200 264 218 246" ${SN}/>
      <circle cx="142" cy="184" r="4" fill="#111827"/><circle cx="256" cy="248" r="4" fill="#111827"/>
    `,
  },
  {
    id: 'fruit_strawberry',
    category: 'fruits',
    difficulty: 'easy',
    name: { ar: 'فراولة', fr: 'Fraise', en: 'Strawberry' },
    fact: {
      ar: 'الفراولة فاكهة حمراء عطرة ولذيذة وتغطيها بذور صغيرة من الخارج!',
      fr: 'La fraise est rouge, sucrée et recouverte de petites graines.',
      en: 'Strawberries are bright red, sweet, and wear their tiny seeds on the outside!',
    },
    numberHints: [
      { x: 200, y: 230, colorIndex: 1 },
      { x: 200, y: 118, colorIndex: 4 },
    ],
    svgInner: `
      <path d="M 122 146 C 110 178, 128 320, 200 338 C 272 320, 290 178, 278 146 C 248 124, 152 124, 122 146 Z" ${S}/>
      <path d="M 134 134 L 166 108 L 200 132 L 234 108 L 266 134 L 228 150 L 200 140 L 172 150 Z" ${S}/>
      <line x1="200" y1="116" x2="200" y2="74" ${SN}/>
      <ellipse cx="164" cy="182" rx="5" ry="9" fill="#111827"/><ellipse cx="236" cy="182" rx="5" ry="9" fill="#111827"/>
      <ellipse cx="200" cy="216" rx="5" ry="9" fill="#111827"/><ellipse cx="164" cy="252" rx="5" ry="9" fill="#111827"/>
      <ellipse cx="236" cy="252" rx="5" ry="9" fill="#111827"/><ellipse cx="200" cy="288" rx="5" ry="9" fill="#111827"/>
    `,
  },
  {
    id: 'fruit_grapes',
    category: 'fruits',
    difficulty: 'medium',
    name: { ar: 'عنب', fr: 'Raisin', en: 'Grapes' },
    fact: {
      ar: 'ينمو العنب في عناقيد جميلة ويمكن أن يكون بنفسجياً أو أخضر.',
      fr: 'Les raisins poussent en jolies grappes violettes ou vertes.',
      en: 'Grapes grow together in big bunches and can be purple, red, or green!',
    },
    numberHints: [
      { x: 146, y: 170, colorIndex: 6 },
      { x: 200, y: 220, colorIndex: 6 },
      { x: 250, y: 105, colorIndex: 4 },
    ],
    svgInner: `
      <line x1="200" y1="130" x2="200" y2="72" ${SN}/>
      <path d="M 202 102 Q 254 64 280 98 Q 248 134 202 102 Z" ${S}/>
      <circle cx="144" cy="166" r="32" ${S}/><circle cx="200" cy="166" r="32" ${S}/><circle cx="256" cy="166" r="32" ${S}/>
      <circle cx="172" cy="218" r="32" ${S}/><circle cx="228" cy="218" r="32" ${S}/>
      <circle cx="172" cy="268" r="32" ${S}/><circle cx="228" cy="268" r="32" ${S}/>
      <circle cx="200" cy="316" r="32" ${S}/>
    `,
  },
  {
    id: 'fruit_watermelon',
    category: 'fruits',
    difficulty: 'easy',
    name: { ar: 'بطيخ', fr: 'Pastèque', en: 'Watermelon' },
    fact: {
      ar: 'البطيخ فاكهة صيفية منعشة مليئة بالماء اللذيذ!',
      fr: 'La pastèque est un fruit d’été très rafraîchissant et juteux.',
      en: 'Watermelon is a sweet, juicy summer treat that keeps us cool!',
    },
    numberHints: [
      { x: 200, y: 220, colorIndex: 1 },
      { x: 200, y: 292, colorIndex: 4 },
    ],
    svgInner: `
      <path d="M 60 176 A 140 140 0 0 0 340 176 Z" ${S}/>
      <path d="M 86 176 A 114 114 0 0 0 314 176 Z" ${S}/>
      <ellipse cx="146" cy="214" rx="6" ry="10" fill="#111827"/>
      <ellipse cx="200" cy="236" rx="6" ry="10" fill="#111827"/>
      <ellipse cx="254" cy="214" rx="6" ry="10" fill="#111827"/>
      <ellipse cx="176" cy="200" rx="6" ry="10" fill="#111827"/>
      <ellipse cx="224" cy="200" rx="6" ry="10" fill="#111827"/>
    `,
  },
  {
    id: 'fruit_pineapple',
    category: 'fruits',
    difficulty: 'medium',
    name: { ar: 'أناناس', fr: 'Ananas', en: 'Pineapple' },
    fact: {
      ar: 'للأناناس تاج أخضر جميل وقشرة ذهبية مليئة بالعصير اللذيذ!',
      fr: 'L’ananas porte une belle couronne de feuilles vertes.',
      en: 'Pineapples wear a spiky green crown on top and taste super sweet inside!',
    },
    numberHints: [
      { x: 200, y: 108, colorIndex: 4 },
      { x: 200, y: 248, colorIndex: 2 },
    ],
    svgInner: `
      <path d="M 164 160 L 138 96 L 176 130 L 200 60 L 224 130 L 262 96 L 236 160 Z" ${S}/>
      <ellipse cx="200" cy="252" rx="76" ry="96" ${S}/>
      <line x1="140" y1="204" x2="254" y2="306" ${SN}/>
      <line x1="164" y1="166" x2="272" y2="264" ${SN}/>
      <line x1="130" y1="252" x2="226" y2="340" ${SN}/>
      <line x1="260" y1="204" x2="146" y2="306" ${SN}/>
      <line x1="236" y1="166" x2="128" y2="264" ${SN}/>
      <line x1="270" y1="252" x2="174" y2="340" ${SN}/>
    `,
  },
  {
    id: 'fruit_cherry',
    category: 'fruits',
    difficulty: 'easy',
    name: { ar: 'كرز', fr: 'Cerises', en: 'Cherries' },
    fact: {
      ar: 'الكرز ينمو غالباً في أزواج جميلة مثل توأم أحمر لامع!',
      fr: 'Les cerises poussent souvent par deux, comme de jolies jumelles.',
      en: 'Cherries often grow in cute pairs connected by green stems!',
    },
    numberHints: [
      { x: 142, y: 274, colorIndex: 1 },
      { x: 258, y: 274, colorIndex: 1 },
      { x: 238, y: 110, colorIndex: 4 },
    ],
    svgInner: `
      <path d="M 142 222 Q 160 130 202 84" ${SN}/>
      <path d="M 258 222 Q 240 130 202 84" ${SN}/>
      <path d="M 204 88 Q 258 62 284 98 Q 246 130 204 88 Z" ${S}/>
      <circle cx="142" cy="272" r="56" ${S}/>
      <circle cx="258" cy="272" r="56" ${S}/>
      <path d="M 116 254 Q 124 238 142 238" ${SN}/>
      <path d="M 232 254 Q 240 238 258 238" ${SN}/>
    `,
  },
  {
    id: 'fruit_pear',
    category: 'fruits',
    difficulty: 'easy',
    name: { ar: 'كمثرى', fr: 'Poire', en: 'Pear' },
    fact: {
      ar: 'الكمثرى ناعمة ولذيذة ومليئة بالألياف المفيدة للجسم.',
      fr: 'La poire est douce, juteuse et pleine de fibres.',
      en: 'Pears are sweet, soft, and shaped just like little golden bells!',
    },
    numberHints: [
      { x: 200, y: 258, colorIndex: 4 },
      { x: 242, y: 92, colorIndex: 4 },
    ],
    svgInner: `
      <line x1="200" y1="112" x2="200" y2="66" ${SN}/>
      <path d="M 202 88 Q 254 58 274 92 Q 238 122 202 88 Z" ${S}/>
      <path d="M 200 112 C 166 112, 152 146, 152 178 C 152 206, 118 228, 118 274 C 118 320, 154 346, 200 346 C 246 346, 282 320, 282 274 C 282 228, 248 206, 248 178 C 248 146, 234 112, 200 112 Z" ${S}/>
      ${EYE(176, 246)}${EYE(224, 246)}
      <path d="M 186 276 Q 200 288 214 276" ${SN}/>
    `,
  },
  {
    id: 'fruit_mango',
    category: 'fruits',
    difficulty: 'easy',
    name: { ar: 'مانجو', fr: 'Mangue', en: 'Mango' },
    fact: {
      ar: 'المانجو فاكهة استوائية عطرية بلون ذهبي وبرتقالي رائع.',
      fr: 'La mangue est un fruit tropical sucré de couleur jaune et orange.',
      en: 'Mangoes are juicy tropical fruits with sunny yellow and orange colors!',
    },
    numberHints: [
      { x: 200, y: 224, colorIndex: 5 },
      { x: 244, y: 92, colorIndex: 4 },
    ],
    svgInner: `
      <line x1="202" y1="116" x2="202" y2="70" ${SN}/>
      <path d="M 204 88 Q 256 60 280 94 Q 242 126 204 88 Z" ${S}/>
      <path d="M 202 114 C 132 114, 112 184, 128 258 C 142 322, 202 350, 250 326 C 288 306, 286 254, 266 204 C 254 166, 256 114, 202 114 Z" ${S}/>
      ${EYE(174, 212)}${EYE(222, 212)}
      <path d="M 186 244 Q 200 258 216 244" ${SN}/>
    `,
  },
];
