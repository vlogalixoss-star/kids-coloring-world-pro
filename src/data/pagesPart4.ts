import { CategoryId, ColoringPage, Difficulty, LocalizedText, NumberHint } from '../types/app';

const S = 'stroke="#111827" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF"';
const SN = 'stroke="#111827" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"';
const EYE = (cx: number, cy: number, r = 5) =>
  `<circle cx="${cx}" cy="${cy}" r="${r + 4}" ${S}/><circle cx="${cx}" cy="${cy}" r="${Math.max(2, r - 1)}" fill="#111827"/>`;
const GROUND = `<path d="M 32 356 Q 200 342 368 356" ${SN}/>`;
const WAVES = `<path d="M 28 326 Q 82 308 136 326 T 244 326 T 352 326" ${SN}/>`;

// Reusable closed-outline scene accents so each drawing feels handcrafted and varied
const ACCENTS = [
  // 0: Sunshine & puffy cloud
  `<circle cx="332" cy="70" r="24" ${S}/><line x1="332" y1="32" x2="332" y2="42" ${SN}/><line x1="332" y1="98" x2="332" y2="108" ${SN}/><line x1="294" y1="70" x2="304" y2="70" ${SN}/><line x1="360" y1="70" x2="370" y2="70" ${SN}/>`,
  // 1: Floating clouds
  `<path d="M 48 86 C 36 86, 36 62, 56 60 C 62 42, 92 42, 100 58 C 118 56, 126 76, 112 86 Z" ${S}/>`,
  // 2: Side flowers
  `<circle cx="68" cy="316" r="14" ${S}/><circle cx="68" cy="316" r="6" ${S}/><line x1="68" y1="330" x2="68" y2="354" ${SN}/><circle cx="332" cy="316" r="14" ${S}/><circle cx="332" cy="316" r="6" ${S}/><line x1="332" y1="330" x2="332" y2="354" ${SN}/>`,
  // 3: Twinkling stars
  `<polygon points="72,56 79,74 98,74 83,85 88,104 72,93 56,104 61,85 46,74 65,74" ${S}/><polygon points="332,68 337,81 351,81 340,89 344,102 332,94 320,102 324,89 313,81 327,81" ${S}/>`,
  // 4: Butterflies & petals
  `<ellipse cx="76" cy="100" rx="14" ry="9" transform="rotate(-25 76 100)" ${S}/><ellipse cx="96" cy="100" rx="14" ry="9" transform="rotate(25 96 100)" ${S}/><ellipse cx="76" cy="116" rx="10" ry="7" transform="rotate(20 76 116)" ${S}/><ellipse cx="96" cy="116" rx="10" ry="7" transform="rotate(-20 96 116)" ${S}/>`,
  // 5: Floating balloons
  `<ellipse cx="64" cy="104" rx="18" ry="22" ${S}/><path d="M 64 126 Q 72 150 62 174" ${SN}/><ellipse cx="338" cy="110" rx="18" ry="22" ${S}/><path d="M 338 132 Q 330 156 340 180" ${SN}/>`,
  // 6: Rolling hills
  `<path d="M 28 354 Q 96 290 164 354" ${S}/><path d="M 236 354 Q 304 296 372 354" ${S}/>`,
  // 7: Hearts garland
  `<path d="M 72 96 C 54 82, 54 60, 72 68 C 90 60, 90 82, 72 96 Z" ${S}/><path d="M 328 96 C 310 82, 310 60, 328 68 C 346 60, 346 82, 328 96 Z" ${S}/>`,
  // 8: Crescent & star
  `<path d="M 88 50 C 56 54, 48 92, 76 106 C 60 92, 64 62, 88 50 Z" ${S}/><circle cx="328" cy="84" r="12" ${S}/>`,
  // 9: Leafy frame corners
  `<path d="M 36 86 Q 48 40 94 40 Q 78 86 36 86 Z" ${S}/><path d="M 364 86 Q 352 40 306 40 Q 322 86 364 86 Z" ${S}/>`,
  // 10: Bubbles
  `<circle cx="62" cy="114" r="16" ${S}/><circle cx="88" cy="82" r="10" ${S}/><circle cx="338" cy="128" r="14" ${S}/><circle cx="318" cy="92" r="9" ${S}/>`,
  // 11: Arch border frame
  `<rect x="24" y="24" width="352" height="352" rx="34" stroke="#111827" stroke-width="5" fill="none"/>`,
];

// Core subject generators per category (each produces multiple distinct crisp black-line drawings)
function drawWildAnimal(variant: number, accent: number): string {
  const bg = `${GROUND}${ACCENTS[accent % ACCENTS.length]}`;
  switch (variant % 6) {
    case 0: // Cub / Wolf / Coyote sitting
      return `${bg}
        <path d="M 254 282 Q 316 266 320 218 Q 302 206 296 232 Q 288 260 250 268 Z" ${S}/>
        <ellipse cx="200" cy="272" rx="64" ry="52" ${S}/>
        <ellipse cx="200" cy="278" rx="34" ry="34" ${S}/>
        <rect x="148" y="302" width="24" height="50" rx="11" ${S}/>
        <rect x="228" y="302" width="24" height="50" rx="11" ${S}/>
        <polygon points="142,126 146,66 184,104" ${S}/>
        <polygon points="258,126 254,66 216,104" ${S}/>
        <circle cx="200" cy="150" r="56" ${S}/>
        <ellipse cx="200" cy="172" rx="28" ry="20" ${S}/>
        ${EYE(178, 140)}${EYE(222, 140)}
        <polygon points="192,162 208,162 200,174" fill="#111827"/>`;
    case 1: // Koala / Lemur
      return `${bg}
        <circle cx="122" cy="134" r="32" ${S}/><circle cx="278" cy="134" r="32" ${S}/>
        <circle cx="122" cy="134" r="16" ${S}/><circle cx="278" cy="134" r="16" ${S}/>
        <ellipse cx="200" cy="268" rx="70" ry="58" ${S}/>
        <ellipse cx="200" cy="272" rx="40" ry="40" ${S}/>
        <rect x="148" y="302" width="26" height="50" rx="12" ${S}/>
        <rect x="226" y="302" width="26" height="50" rx="12" ${S}/>
        <ellipse cx="200" cy="154" rx="64" ry="54" ${S}/>
        <ellipse cx="200" cy="164" rx="18" ry="24" ${S}/>
        ${EYE(168, 146)}${EYE(232, 146)}`;
    case 2: // Hippo / Rhino
      return `${bg}
        <ellipse cx="200" cy="256" rx="88" ry="62" ${S}/>
        <rect x="136" y="294" width="32" height="58" rx="12" ${S}/>
        <rect x="232" y="294" width="32" height="58" rx="12" ${S}/>
        <circle cx="148" cy="108" r="18" ${S}/><circle cx="252" cy="108" r="18" ${S}/>
        <ellipse cx="200" cy="156" rx="66" ry="54" ${S}/>
        <ellipse cx="200" cy="186" rx="54" ry="30" ${S}/>
        <circle cx="180" cy="184" r="6" fill="#111827"/><circle cx="220" cy="184" r="6" fill="#111827"/>
        ${EYE(176, 138)}${EYE(224, 138)}`;
    case 3: // Hedgehog / Porcupine
      return `${bg}
        <path d="M 102 254 C 98 158, 224 128, 286 198 L 306 208 L 284 226 L 310 244 L 278 258 L 302 276 L 268 292 Z" ${S}/>
        <ellipse cx="198" cy="264" rx="82" ry="52" ${S}/>
        <ellipse cx="122" cy="262" rx="46" ry="34" ${S}/>
        <circle cx="80" cy="262" r="10" fill="#111827"/>
        ${EYE(118, 250, 4)}
        <rect x="150" y="304" width="24" height="44" rx="10" ${S}/>
        <rect x="224" y="304" width="24" height="44" rx="10" ${S}/>`;
    case 4: // Deer / Reindeer
      return `${bg}
        <path d="M 164 102 L 138 62 M 152 84 L 132 82 M 236 102 L 262 62 M 248 84 L 268 82" ${SN}/>
        <ellipse cx="200" cy="268" rx="70" ry="48" ${S}/>
        <circle cx="174" cy="258" r="10" ${S}/><circle cx="222" cy="266" r="12" ${S}/>
        <rect x="152" y="298" width="20" height="54" rx="8" ${S}/>
        <rect x="228" y="298" width="20" height="54" rx="8" ${S}/>
        <ellipse cx="144" cy="118" rx="22" ry="11" transform="rotate(-18 144 118)" ${S}/>
        <ellipse cx="256" cy="118" rx="22" ry="11" transform="rotate(18 256 118)" ${S}/>
        <ellipse cx="200" cy="150" rx="46" ry="48" ${S}/>
        ${EYE(180, 144)}${EYE(220, 144)}
        <ellipse cx="200" cy="176" rx="14" ry="10" ${S}/>`;
    default: // Squirrel / Raccoon
      return `${bg}
        <path d="M 248 288 C 330 288, 344 186, 294 156 C 266 138, 254 176, 266 210 C 276 236, 262 256, 240 264 Z" ${S}/>
        <ellipse cx="192" cy="268" rx="60" ry="54" ${S}/>
        <ellipse cx="192" cy="274" rx="32" ry="36" ${S}/>
        <circle cx="144" cy="108" r="22" ${S}/><circle cx="240" cy="108" r="22" ${S}/>
        <circle cx="192" cy="154" r="54" ${S}/>
        <path d="M 142 152 Q 192 126 242 152 Q 214 178 192 162 Q 170 178 142 152 Z" ${S}/>
        ${EYE(172, 152, 4)}${EYE(212, 152, 4)}
        <circle cx="192" cy="178" r="8" fill="#111827"/>`;
  }
}

function drawPet(variant: number, accent: number): string {
  const bg = `${GROUND}${ACCENTS[accent % ACCENTS.length]}`;
  switch (variant % 5) {
    case 0: // Kitten in basket
      return `${bg}
        <polygon points="146,160 152,102 188,136" ${S}/><polygon points="254,160 248,102 212,136" ${S}/>
        <circle cx="200" cy="180" r="54" ${S}/>
        ${EYE(178, 174)}${EYE(222, 174)}
        <path d="M 186 202 Q 200 212 214 202" ${SN}/>
        <path d="M 96 226 L 304 226 L 274 342 L 126 342 Z" ${S}/>
        <line x1="108" y1="264" x2="292" y2="264" ${SN}/><line x1="118" y1="302" x2="282" y2="302" ${SN}/>`;
    case 1: // Puppy with bone
      return `${bg}
        <ellipse cx="200" cy="264" rx="68" ry="52" ${S}/>
        <ellipse cx="132" cy="148" rx="22" ry="44" transform="rotate(14 132 148)" ${S}/>
        <ellipse cx="268" cy="148" rx="22" ry="44" transform="rotate(-14 268 148)" ${S}/>
        <circle cx="200" cy="146" r="56" ${S}/>
        ${EYE(176, 136)}${EYE(224, 136)}
        <ellipse cx="200" cy="164" rx="14" ry="10" fill="#111827"/>
        <rect x="150" y="314" width="100" height="22" rx="11" ${S}/>
        <circle cx="146" cy="316" r="12" ${S}/><circle cx="146" cy="334" r="12" ${S}/>
        <circle cx="254" cy="316" r="12" ${S}/><circle cx="254" cy="334" r="12" ${S}/>`;
    case 2: // Bunny holding carrot
      return `${bg}
        <ellipse cx="174" cy="86" rx="16" ry="50" transform="rotate(-8 174 86)" ${S}/>
        <ellipse cx="226" cy="86" rx="16" ry="50" transform="rotate(8 226 86)" ${S}/>
        <ellipse cx="200" cy="272" rx="64" ry="56" ${S}/>
        <circle cx="200" cy="168" r="50" ${S}/>
        ${EYE(180, 160)}${EYE(220, 160)}
        <polygon points="154,256 246,256 200,322" ${S}/>
        <path d="M 186 256 L 178 232 M 200 256 L 200 228 M 214 256 L 222 232" ${SN}/>`;
    case 3: // Farm Horse / Pony with bow
      return `${bg}
        <ellipse cx="206" cy="264" rx="76" ry="48" ${S}/>
        <rect x="148" y="294" width="22" height="58" rx="8" ${S}/>
        <rect x="242" y="294" width="22" height="58" rx="8" ${S}/>
        <path d="M 150 242 L 152 132 L 198 132 L 208 236 Z" ${S}/>
        <ellipse cx="164" cy="134" rx="46" ry="30" ${S}/>
        <polygon points="146,104 140,68 166,94" ${S}/>
        <polygon points="184,104 192,68 166,94" ${S}/>
        ${EYE(162, 126, 4)}
        <circle cx="200" cy="212" r="14" ${S}/>`;
    default: // Fluffy Lamb / Alpaca
      return `${bg}
        <rect x="156" y="298" width="22" height="54" rx="8" ${S}/>
        <rect x="222" y="298" width="22" height="54" rx="8" ${S}/>
        <path d="M 128 242 C 102 222, 126 178, 164 186 C 178 158, 222 158, 236 186 C 274 178, 298 222, 272 242 C 292 276, 256 312, 220 302 C 200 318, 180 314, 168 302 C 132 312, 108 274, 128 242 Z" ${S}/>
        <circle cx="200" cy="148" r="44" ${S}/>
        <ellipse cx="144" cy="136" rx="22" ry="11" ${S}/><ellipse cx="256" cy="136" rx="22" ry="11" ${S}/>
        ${EYE(182, 144, 4)}${EYE(218, 144, 4)}`;
  }
}

function drawBird(variant: number, accent: number): string {
  const bg = `${ACCENTS[accent % ACCENTS.length]}`;
  switch (variant % 5) {
    case 0: // Songbird on branch
      return `${bg}<path d="M 38 300 Q 200 282 362 304" ${SN}/>
        <polygon points="244,200 326,172 316,222" ${S}/>
        <ellipse cx="196" cy="208" rx="68" ry="54" ${S}/>
        <ellipse cx="210" cy="208" rx="40" ry="26" ${S}/>
        <circle cx="152" cy="146" r="42" ${S}/>
        <polygon points="112,146 82,156 112,166" ${S}/>
        ${EYE(144, 140)}
        <line x1="184" y1="262" x2="184" y2="294" ${SN}/><line x1="214" y1="262" x2="214" y2="294" ${SN}/>`;
    case 1: // Toucan with big beak
      return `${bg}<path d="M 48 318 L 352 318" ${SN}/>
        <ellipse cx="204" cy="228" rx="58" ry="68" ${S}/>
        <ellipse cx="218" cy="236" rx="34" ry="44" ${S}/>
        <circle cx="194" cy="136" r="44" ${S}/>
        <path d="M 152 122 C 92 122, 68 148, 72 178 C 110 166, 148 162, 166 156 Z" ${S}/>
        <line x1="112" y1="126" x2="112" y2="168" ${SN}/>
        ${EYE(182, 130, 5)}`;
    case 2: // Baby Chick hatching
      return `${bg}${GROUND}
        <circle cx="200" cy="166" r="56" ${S}/>
        <polygon points="184,114 200,82 216,114" ${S}/>
        ${EYE(178, 158)}${EYE(222, 158)}
        <polygon points="188,176 212,176 200,192" ${S}/>
        <path d="M 118 228 L 154 246 L 182 218 L 214 246 L 244 218 L 282 228 C 288 308, 250 344, 200 344 C 150 344, 112 308, 118 228 Z" ${S}/>`;
    case 3: // Soaring Bird with spread wings
      return `${bg}
        <path d="M 154 198 Q 62 128 38 188 Q 84 228 156 238 Z" ${S}/>
        <path d="M 246 198 Q 338 128 362 188 Q 316 228 244 238 Z" ${S}/>
        <ellipse cx="200" cy="224" rx="48" ry="64" ${S}/>
        <circle cx="200" cy="144" r="38" ${S}/>
        <polygon points="188,154 212,154 200,174" ${S}/>
        ${EYE(186, 138, 4)}${EYE(214, 138, 4)}`;
    default: // Cute Owl in frame
      return `${bg}<path d="M 38 320 L 362 320" ${SN}/>
        <polygon points="138,118 128,74 172,102" ${S}/><polygon points="262,118 272,74 228,102" ${S}/>
        <ellipse cx="200" cy="240" rx="74" ry="72" ${S}/>
        <ellipse cx="200" cy="256" rx="44" ry="42" ${S}/>
        <circle cx="200" cy="148" r="56" ${S}/>
        <circle cx="174" cy="144" r="20" ${S}/><circle cx="226" cy="144" r="20" ${S}/>
        ${EYE(174, 144, 4)}${EYE(226, 144, 4)}
        <polygon points="190,158 210,158 200,176" ${S}/>`;
  }
}

function drawSeaCreature(variant: number, accent: number): string {
  const bg = `${WAVES}${ACCENTS[accent % ACCENTS.length]}`;
  switch (variant % 5) {
    case 0: // Striped Fish
      return `${bg}
        <path d="M 164 148 Q 190 92 232 132 Z" ${S}/>
        <path d="M 278 200 L 342 142 Q 354 200 342 258 Z" ${S}/>
        <ellipse cx="192" cy="200" rx="92" ry="60" ${S}/>
        <path d="M 156 142 Q 142 200 156 258" ${SN}/><path d="M 200 140 Q 186 200 200 260" ${SN}/>
        <path d="M 244 148 Q 232 200 244 252" ${SN}/>
        ${EYE(132, 186)}`;
    case 1: // Pufferfish
      return `${bg}
        <polygon points="200,98 184,124 216,124" ${S}/><polygon points="200,302 184,276 216,276" ${S}/>
        <polygon points="94,200 120,184 120,216" ${S}/><polygon points="306,200 280,184 280,216" ${S}/>
        <circle cx="200" cy="200" r="82" ${S}/>
        ${EYE(170, 184)}${EYE(230, 184)}
        <circle cx="200" cy="224" r="12" ${S}/>`;
    case 2: // Seashell & Pearl
      return `${bg}
        <path d="M 86 256 C 68 148, 134 86, 200 86 C 266 86, 332 148, 314 256 L 266 296 L 134 296 Z" ${S}/>
        <line x1="200" y1="86" x2="200" y2="296" ${SN}/>
        <line x1="142" y1="104" x2="174" y2="296" ${SN}/><line x1="258" y1="104" x2="226" y2="296" ${SN}/>
        <circle cx="200" cy="252" r="24" ${S}/>`;
    case 3: // Narwhal
      return `${bg}
        <polygon points="104,174 44,122 118,162" ${S}/>
        <path d="M 96 226 C 96 146, 240 136, 276 206 L 336 172 Q 348 216 336 256 L 274 232 C 242 284, 96 276, 96 226 Z" ${S}/>
        <path d="M 106 244 Q 176 238 238 264 Q 172 284 106 244 Z" ${S}/>
        ${EYE(142, 208, 4)}`;
    default: // Stingray / Manta
      return `${bg}
        <path d="M 200 288 Q 204 338 230 356" ${SN}/>
        <path d="M 200 96 C 254 148, 338 176, 338 206 C 338 232, 258 242, 200 296 C 142 242, 62 232, 62 206 C 62 176, 146 148, 200 96 Z" ${S}/>
        <circle cx="152" cy="196" r="12" ${S}/><circle cx="248" cy="196" r="12" ${S}/>
        ${EYE(178, 154, 4)}${EYE(222, 154, 4)}`;
  }
}

function drawFruit(variant: number, accent: number): string {
  const bg = `${ACCENTS[accent % ACCENTS.length]}`;
  switch (variant % 5) {
    case 0: // Peach / Plum / Apricot
      return `${bg}
        <line x1="200" y1="126" x2="200" y2="74" ${SN}/>
        <path d="M 202 102 Q 258 62 282 100 Q 246 134 202 102 Z" ${S}/>
        <circle cx="200" cy="226" r="106" ${S}/>
        <path d="M 200 120 Q 174 226 200 332" ${SN}/>
        ${EYE(164, 218)}${EYE(236, 218)}`;
    case 1: // Lemon / Lime Slice
      return `${bg}
        <circle cx="200" cy="200" r="118" ${S}/>
        <circle cx="200" cy="200" r="96" ${S}/>
        <line x1="200" y1="104" x2="200" y2="296" ${SN}/>
        <line x1="104" y1="200" x2="296" y2="200" ${SN}/>
        <line x1="132" y1="132" x2="268" y2="268" ${SN}/>
        <line x1="268" y1="132" x2="132" y2="268" ${SN}/>
        <circle cx="200" cy="200" r="18" ${S}/>`;
    case 2: // Fruit Bowl
      return `${bg}
        <circle cx="148" cy="186" r="46" ${S}/>
        <circle cx="252" cy="186" r="46" ${S}/>
        <circle cx="200" cy="158" r="48" ${S}/>
        <path d="M 76 206 L 324 206 C 316 302, 268 334, 200 334 C 132 334, 84 302, 76 206 Z" ${S}/>
        <path d="M 102 252 Q 200 272 298 252" ${SN}/>`;
    case 3: // Kiwi Half
      return `${bg}
        <ellipse cx="200" cy="212" rx="112" ry="96" ${S}/>
        <ellipse cx="200" cy="212" rx="90" ry="74" ${S}/>
        <ellipse cx="200" cy="212" rx="34" ry="26" ${S}/>
        <circle cx="200" cy="164" r="5" fill="#111827"/><circle cx="200" cy="260" r="5" fill="#111827"/>
        <circle cx="144" cy="212" r="5" fill="#111827"/><circle cx="256" cy="212" r="5" fill="#111827"/>
        <circle cx="162" cy="176" r="5" fill="#111827"/><circle cx="238" cy="176" r="5" fill="#111827"/>
        <circle cx="162" cy="248" r="5" fill="#111827"/><circle cx="238" cy="248" r="5" fill="#111827"/>`;
    default: // Coconut / Melon Drink
      return `${bg}
        <rect x="218" y="64" width="16" height="94" rx="6" transform="rotate(14 218 64)" ${S}/>
        <circle cx="200" cy="222" r="102" ${S}/>
        <path d="M 104 196 Q 200 228 296 196" ${SN}/>
        <path d="M 136 164 Q 200 184 264 164" ${SN}/>
        <rect x="136" y="252" width="128" height="30" rx="8" ${S}/>`;
  }
}

function drawVegetable(variant: number, accent: number): string {
  const bg = `${ACCENTS[accent % ACCENTS.length]}`;
  switch (variant % 5) {
    case 0: // Mushroom
      return `${bg}${GROUND}
        <rect x="158" y="218" width="84" height="132" rx="22" ${S}/>
        <path d="M 68 228 C 68 96, 332 96, 332 228 Z" ${S}/>
        <circle cx="144" cy="166" r="22" ${S}/><circle cx="250" cy="156" r="24" ${S}/>
        <circle cx="198" cy="126" r="18" ${S}/>
        ${EYE(182, 276, 4)}${EYE(218, 276, 4)}`;
    case 1: // Radish / Turnip
      return `${bg}
        <path d="M 192 132 Q 152 68 176 58 Q 196 86 198 130 Z" ${S}/>
        <path d="M 208 132 Q 248 68 224 58 Q 204 86 202 130 Z" ${S}/>
        <circle cx="200" cy="226" r="88" ${S}/>
        <polygon points="184,308 216,308 200,354" ${S}/>
        ${EYE(172, 218)}${EYE(228, 218)}`;
    case 2: // Pea Pod
      return `${bg}
        <path d="M 68 268 C 72 184, 152 108, 326 112 C 334 198, 254 278, 68 268 Z" ${S}/>
        <circle cx="142" cy="224" r="30" ${S}/><circle cx="204" cy="192" r="30" ${S}/><circle cx="264" cy="158" r="30" ${S}/>
        ${EYE(132, 220, 3)}${EYE(152, 220, 3)}${EYE(194, 188, 3)}${EYE(214, 188, 3)}`;
    case 3: // Cabbage / Lettuce
      return `${bg}
        <path d="M 104 268 C 72 204, 114 114, 200 114 C 286 114, 328 204, 296 268 C 266 322, 134 322, 104 268 Z" ${S}/>
        <path d="M 142 290 C 122 224, 152 162, 200 162 C 248 162, 278 224, 258 290" ${SN}/>
        <circle cx="200" cy="236" r="46" ${S}/>`;
    default: // Basket of Veggies
      return `${bg}
        <ellipse cx="148" cy="176" rx="34" ry="52" ${S}/>
        <ellipse cx="252" cy="176" rx="34" ry="52" ${S}/>
        <circle cx="200" cy="166" r="44" ${S}/>
        <path d="M 74 214 L 326 214 L 294 334 L 106 334 Z" ${S}/>
        <line x1="92" y1="256" x2="308" y2="256" ${SN}/><line x1="100" y1="296" x2="300" y2="296" ${SN}/>`;
  }
}

function drawTransport(variant: number, accent: number): string {
  const bg = `${ACCENTS[accent % ACCENTS.length]}`;
  switch (variant % 5) {
    case 0: // Hot Air Balloon
      return `${bg}
        <path d="M 200 58 C 296 58, 314 152, 240 242 L 160 242 C 86 152, 104 58, 200 58 Z" ${S}/>
        <path d="M 200 58 Q 146 152 180 242" ${SN}/><path d="M 200 58 Q 254 152 220 242" ${SN}/>
        <line x1="168" y1="242" x2="174" y2="286" ${SN}/><line x1="232" y1="242" x2="226" y2="286" ${SN}/>
        <rect x="164" y="286" width="72" height="54" rx="10" ${S}/>`;
    case 1: // Dump Truck / Tractor
      return `${bg}${GROUND}
        <rect x="64" y="168" width="154" height="94" rx="10" ${S}/>
        <path d="M 218 148 L 296 148 L 328 212 L 328 262 L 218 262 Z" ${S}/>
        <rect x="234" y="164" width="54" height="44" rx="6" ${S}/>
        <circle cx="118" cy="274" r="38" ${S}/><circle cx="118" cy="274" r="16" ${S}/>
        <circle cx="272" cy="274" r="46" ${S}/><circle cx="272" cy="274" r="20" ${S}/>`;
    case 2: // Scooter / Moped
      return `${bg}${GROUND}
        <circle cx="112" cy="278" r="34" ${S}/><circle cx="288" cy="278" r="34" ${S}/>
        <path d="M 112 244 L 194 244 L 228 192 L 288 192 L 288 244" ${SN}/>
        <rect x="128" y="198" width="72" height="22" rx="10" ${S}/>
        <line x1="256" y1="192" x2="246" y2="128" ${SN}/><line x1="226" y1="128" x2="266" y2="128" ${SN}/>`;
    case 3: // City Tram / Metro
      return `${bg}<line x1="28" y1="316" x2="372" y2="316" ${SN}/>
        <rect x="52" y="136" width="296" height="144" rx="28" ${S}/>
        <rect x="78" y="162" width="58" height="54" rx="8" ${S}/>
        <rect x="171" y="162" width="58" height="54" rx="8" ${S}/>
        <rect x="264" y="162" width="58" height="54" rx="8" ${S}/>
        <circle cx="122" cy="284" r="26" ${S}/><circle cx="278" cy="284" r="26" ${S}/>`;
    default: // Cruise Ship / Ferry
      return `${bg}${WAVES}
        <rect x="126" y="146" width="148" height="56" rx="8" ${S}/>
        <rect x="156" y="102" width="46" height="44" rx="6" ${S}/>
        <rect x="218" y="114" width="32" height="32" rx="4" ${S}/>
        <polygon points="56,202 344,202 308,298 92,298" ${S}/>
        <circle cx="136" cy="248" r="14" ${S}/><circle cx="200" cy="248" r="14" ${S}/><circle cx="264" cy="248" r="14" ${S}/>`;
  }
}

function drawLetterNumber(glyph: string, accent: number): string {
  const safeGlyph = glyph.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `${ACCENTS[accent % ACCENTS.length]}
    <rect x="44" y="44" width="312" height="312" rx="42" ${S}/>
    <rect x="64" y="64" width="272" height="272" rx="30" stroke="#111827" stroke-width="4" stroke-dasharray="10 8" fill="none"/>
    <text x="200" y="256" text-anchor="middle" font-size="180" font-weight="900" font-family="Outfit, Cairo, sans-serif" fill="#FFFFFF" stroke="#111827" stroke-width="9" paint-order="stroke fill">${safeGlyph}</text>
    <circle cx="96" cy="96" r="14" ${S}/><circle cx="304" cy="96" r="14" ${S}/>
    <circle cx="96" cy="304" r="14" ${S}/><circle cx="304" cy="304" r="14" ${S}/>`;
}

function drawShapePattern(variant: number, accent: number): string {
  const bg = `${ACCENTS[accent % ACCENTS.length]}`;
  const sides = 5 + (variant % 6);
  const cx = 200;
  const cy = 200;
  const ptsOuter = Array.from({ length: sides }, (_, i) => {
    const a = (i * 2 * Math.PI) / sides - Math.PI / 2;
    return `${Math.round(cx + Math.cos(a) * 124)},${Math.round(cy + Math.sin(a) * 124)}`;
  }).join(' ');
  const ptsInner = Array.from({ length: sides }, (_, i) => {
    const a = (i * 2 * Math.PI) / sides - Math.PI / 2 + Math.PI / sides;
    return `${Math.round(cx + Math.cos(a) * 68)},${Math.round(cy + Math.sin(a) * 68)}`;
  }).join(' ');
  const spokes = Array.from({ length: sides }, (_, i) => {
    const a = (i * 2 * Math.PI) / sides - Math.PI / 2;
    return `<line x1="200" y1="200" x2="${Math.round(cx + Math.cos(a) * 124)}" y2="${Math.round(cy + Math.sin(a) * 124)}" ${SN}/>`;
  }).join('');
  return `${bg}
    <circle cx="200" cy="200" r="134" ${S}/>
    <polygon points="${ptsOuter}" ${S}/>
    <polygon points="${ptsInner}" ${S}/>
    ${spokes}
    <circle cx="200" cy="200" r="34" ${S}/>`;
}

function drawNature(variant: number, accent: number): string {
  const bg = `${GROUND}${ACCENTS[accent % ACCENTS.length]}`;
  switch (variant % 5) {
    case 0: // Sunflower
      return `${bg}
        <rect x="192" y="216" width="16" height="136" ${S}/>
        <ellipse cx="148" cy="292" rx="34" ry="16" transform="rotate(-22 148 292)" ${S}/>
        <ellipse cx="252" cy="276" rx="34" ry="16" transform="rotate(22 252 276)" ${S}/>
        <circle cx="200" cy="148" r="78" stroke="#111827" stroke-width="6" stroke-dasharray="16 8" fill="#FFFFFF"/>
        <circle cx="200" cy="148" r="52" ${S}/>
        ${EYE(184, 142, 4)}${EYE(216, 142, 4)}
        <path d="M 188 164 Q 200 174 212 164" ${SN}/>`;
    case 1: // Pine Tree
      return `${bg}
        <rect x="176" y="286" width="48" height="66" rx="6" ${S}/>
        <polygon points="200,162 84,292 316,292" ${S}/>
        <polygon points="200,104 106,220 294,220" ${S}/>
        <polygon points="200,56 132,148 268,148" ${S}/>`;
    case 2: // Palm Island
      return `${WAVES}
        <path d="M 92 318 Q 200 264 308 318 Z" ${S}/>
        <path d="M 192 296 Q 214 218 192 140 L 214 140 Q 238 218 214 296 Z" ${S}/>
        <path d="M 200 144 Q 134 102 96 154 Q 148 152 200 144 Z" ${S}/>
        <path d="M 200 144 Q 266 102 304 154 Q 252 152 200 144 Z" ${S}/>
        <path d="M 200 144 Q 164 66 124 88 Q 166 120 200 144 Z" ${S}/>
        <path d="M 200 144 Q 236 66 276 88 Q 234 120 200 144 Z" ${S}/>`;
    case 3: // Butterfly on Flower
      return `${bg}
        <ellipse cx="144" cy="156" rx="54" ry="38" transform="rotate(-24 144 156)" ${S}/>
        <ellipse cx="256" cy="156" rx="54" ry="38" transform="rotate(24 256 156)" ${S}/>
        <ellipse cx="152" cy="228" rx="42" ry="30" transform="rotate(24 152 228)" ${S}/>
        <ellipse cx="248" cy="228" rx="42" ry="30" transform="rotate(-24 248 228)" ${S}/>
        <ellipse cx="200" cy="192" rx="18" ry="68" ${S}/>
        <circle cx="200" cy="116" r="18" ${S}/>
        <path d="M 190 100 Q 172 72 162 76" ${SN}/><path d="M 210 100 Q 228 72 238 76" ${SN}/>`;
    default: // Cozy Campfire & Tent
      return `${bg}
        <polygon points="88,348 200,146 312,348" ${S}/>
        <polygon points="168,348 200,248 232,348" ${S}/>
        <circle cx="200" cy="196" r="18" ${S}/>`;
  }
}

function drawProfession(variant: number, accent: number): string {
  const bg = `${GROUND}${ACCENTS[accent % ACCENTS.length]}`;
  switch (variant % 4) {
    case 0: // Uniformed helper with hat & badge
      return `${bg}
        <path d="M 134 352 L 146 218 L 254 218 L 266 352 Z" ${S}/>
        <circle cx="200" cy="264" r="18" ${S}/>
        <circle cx="200" cy="152" r="54" ${S}/>
        <path d="M 142 114 C 142 64, 258 64, 258 114 Z" ${S}/>
        <rect x="130" y="106" width="140" height="16" rx="8" ${S}/>
        ${EYE(180, 146, 5)}${EYE(220, 146, 5)}
        <path d="M 186 174 Q 200 186 214 174" ${SN}/>`;
    case 1: // Tool Kit / Science Flask
      return `${bg}
        <rect x="172" y="78" width="56" height="68" rx="8" ${S}/>
        <rect x="160" y="64" width="80" height="18" rx="8" ${S}/>
        <path d="M 172 146 L 86 308 Q 76 332 104 332 L 296 332 Q 324 332 314 308 L 228 146 Z" ${S}/>
        <path d="M 124 248 Q 200 228 276 248" ${SN}/>
        <circle cx="176" cy="284" r="12" ${S}/><circle cx="228" cy="272" r="10" ${S}/>`;
    case 2: // Briefcase / Medical Bag
      return `${bg}
        <path d="M 156 138 L 156 104 Q 200 84 244 104 L 244 138" ${SN}/>
        <rect x="78" y="138" width="244" height="182" rx="28" ${S}/>
        <circle cx="200" cy="228" r="46" ${S}/>
        <path d="M 178 228 H 222 M 200 206 V 250" stroke="#111827" stroke-width="12" stroke-linecap="round"/>`;
    default: // Musician / Instrument
      return `${bg}
        <rect x="184" y="68" width="32" height="156" rx="8" ${S}/>
        <rect x="172" y="54" width="56" height="30" rx="8" ${S}/>
        <circle cx="200" cy="212" r="56" ${S}/>
        <circle cx="200" cy="296" r="70" ${S}/>
        <circle cx="200" cy="226" r="22" ${S}/>`;
  }
}

function drawSpace(variant: number, accent: number): string {
  const bg = `${ACCENTS[accent % ACCENTS.length]}`;
  switch (variant % 4) {
    case 0: // Ringed Planet
      return `${bg}
        <circle cx="200" cy="200" r="88" ${S}/>
        <ellipse cx="200" cy="200" rx="154" ry="34" transform="rotate(-16 200 200)" ${SN}/>
        <circle cx="164" cy="176" r="18" ${S}/><circle cx="238" cy="226" r="16" ${S}/>`;
    case 1: // Satellite
      return `${bg}
        <rect x="52" y="156" width="84" height="88" rx="8" ${S}/>
        <rect x="264" y="156" width="84" height="88" rx="8" ${S}/>
        <line x1="94" y1="156" x2="94" y2="244" ${SN}/><line x1="306" y1="156" x2="306" y2="244" ${SN}/>
        <rect x="150" y="142" width="100" height="116" rx="22" ${S}/>
        <circle cx="200" cy="200" r="26" ${S}/>`;
    case 2: // Space Helmet / Rover
      return `${bg}
        <circle cx="200" cy="194" r="106" ${S}/>
        <ellipse cx="200" cy="194" rx="76" ry="56" ${S}/>
        ${EYE(176, 188, 5)}${EYE(224, 188, 5)}
        <path d="M 184 218 Q 200 232 216 218" ${SN}/>
        <rect x="140" y="294" width="120" height="32" rx="12" ${S}/>`;
    default: // Moon Rover
      return `${bg}${GROUND}
        <rect x="108" y="184" width="184" height="92" rx="20" ${S}/>
        <rect x="154" y="128" width="92" height="56" rx="12" ${S}/>
        <circle cx="122" cy="296" r="34" ${S}/><circle cx="200" cy="296" r="34" ${S}/><circle cx="278" cy="296" r="34" ${S}/>`;
  }
}

function drawDinosaur(variant: number, accent: number): string {
  const bg = `${GROUND}${ACCENTS[accent % ACCENTS.length]}`;
  switch (variant % 4) {
    case 0: // Long-neck Dino
      return `${bg}
        <path d="M 278 250 Q 338 268 346 244 Q 320 292 268 282 Z" ${S}/>
        <ellipse cx="222" cy="252" rx="72" ry="52" ${S}/>
        <rect x="170" y="292" width="24" height="60" rx="10" ${S}/><rect x="242" y="292" width="24" height="60" rx="10" ${S}/>
        <path d="M 164 242 Q 134 164 138 92 L 166 92 Q 166 162 194 226 Z" ${S}/>
        <ellipse cx="144" cy="92" rx="34" ry="22" ${S}/>${EYE(142, 88, 4)}`;
    case 1: // Spiky Dino
      return `${bg}
        <polygon points="158,184 182,134 204,180" ${S}/><polygon points="204,180 232,128 254,182" ${S}/>
        <ellipse cx="208" cy="244" rx="78" ry="54" ${S}/>
        <rect x="154" y="288" width="24" height="64" rx="10" ${S}/><rect x="234" y="288" width="24" height="64" rx="10" ${S}/>
        <ellipse cx="114" cy="238" rx="34" ry="24" ${S}/>${EYE(108, 232, 4)}`;
    case 2: // Dino Footprint
      return `${bg}
        <ellipse cx="200" cy="246" rx="76" ry="82" ${S}/>
        <ellipse cx="132" cy="118" rx="28" ry="42" transform="rotate(-22 132 118)" ${S}/>
        <ellipse cx="200" cy="98" rx="28" ry="44" ${S}/>
        <ellipse cx="268" cy="118" rx="28" ry="42" transform="rotate(22 268 118)" ${S}/>`;
    default: // Baby Dino Smiling
      return `${bg}
        <circle cx="200" cy="156" r="56" ${S}/>
        <ellipse cx="200" cy="264" rx="64" ry="62" ${S}/>
        <ellipse cx="200" cy="272" rx="36" ry="40" ${S}/>
        <polygon points="184,102 200,72 216,102" ${S}/>
        ${EYE(180, 148, 5)}${EYE(220, 148, 5)}
        <rect x="152" y="312" width="26" height="40" rx="10" ${S}/><rect x="222" y="312" width="26" height="40" rx="10" ${S}/>`;
  }
}

function drawFantasy(variant: number, accent: number): string {
  const bg = `${ACCENTS[accent % ACCENTS.length]}`;
  switch (variant % 4) {
    case 0: // Castle Tower
      return `${bg}${GROUND}
        <rect x="142" y="154" width="116" height="198" ${S}/>
        <polygon points="124,154 200,66 276,154" ${S}/>
        <path d="M 176 352 L 176 286 A 24 24 0 0 1 224 286 L 224 352 Z" ${S}/>
        <circle cx="200" cy="216" r="24" ${S}/>`;
    case 1: // Magic Wand & Stars
      return `${bg}
        <rect x="184" y="168" width="32" height="178" rx="12" transform="rotate(24 200 250)" ${S}/>
        <polygon points="236,68 256,118 310,122 268,156 282,210 236,180 190,210 204,156 162,122 216,118" ${S}/>`;
    case 2: // Treasure Chest
      return `${bg}${GROUND}
        <path d="M 88 184 C 88 118, 312 118, 312 184 Z" ${S}/>
        <rect x="88" y="184" width="224" height="136" rx="16" ${S}/>
        <rect x="174" y="168" width="52" height="58" rx="10" ${S}/>
        <circle cx="200" cy="196" r="10" fill="#111827"/>`;
    default: // Magic Key
      return `${bg}
        <circle cx="200" cy="134" r="64" ${S}/>
        <circle cx="200" cy="134" r="28" ${S}/>
        <rect x="182" y="198" width="36" height="146" rx="10" ${S}/>
        <rect x="218" y="264" width="46" height="22" rx="6" ${S}/>
        <rect x="218" y="302" width="34" height="22" rx="6" ${S}/>`;
  }
}

function drawDailyLife(variant: number, accent: number): string {
  const bg = `${ACCENTS[accent % ACCENTS.length]}`;
  switch (variant % 5) {
    case 0: // Cupcake
      return `${bg}
        <polygon points="116,214 284,214 256,336 144,336" ${S}/>
        <path d="M 102 214 C 90 144, 152 108, 200 108 C 248 108, 310 144, 298 214 Z" ${S}/>
        <circle cx="200" cy="96" r="24" ${S}/>
        <line x1="156" y1="214" x2="168" y2="336" ${SN}/><line x1="200" y1="214" x2="200" y2="336" ${SN}/>
        <line x1="244" y1="214" x2="232" y2="336" ${SN}/>`;
    case 1: // Ice Cream Cone
      return `${bg}
        <polygon points="134,196 266,196 200,350" ${S}/>
        <circle cx="164" cy="168" r="46" ${S}/>
        <circle cx="236" cy="168" r="46" ${S}/>
        <circle cx="200" cy="116" r="48" ${S}/>`;
    case 2: // Gift Box
      return `${bg}
        <rect x="92" y="164" width="216" height="168" rx="18" ${S}/>
        <rect x="78" y="126" width="244" height="44" rx="10" ${S}/>
        <rect x="180" y="126" width="40" height="206" ${S}/>
        <ellipse cx="164" cy="100" rx="34" ry="20" transform="rotate(-18 164 100)" ${S}/>
        <ellipse cx="236" cy="100" rx="34" ry="20" transform="rotate(18 236 100)" ${S}/>`;
    case 3: // Smiling Mug / Cup
      return `${bg}
        <path d="M 278 168 C 334 168, 334 268, 278 268" ${SN}/>
        <path d="M 106 142 L 284 142 L 268 312 Q 195 338 122 312 Z" ${S}/>
        ${EYE(168, 218, 5)}${EYE(222, 218, 5)}
        <path d="M 178 250 Q 195 266 212 250" ${SN}/>`;
    default: // Cute Clock / Watch
      return `${bg}
        <circle cx="132" cy="104" r="28" ${S}/><circle cx="268" cy="104" r="28" ${S}/>
        <circle cx="200" cy="212" r="114" ${S}/>
        <circle cx="200" cy="212" r="88" ${S}/>
        <line x1="200" y1="212" x2="200" y2="148" ${SN}/>
        <line x1="200" y1="212" x2="246" y2="212" ${SN}/>
        <circle cx="200" cy="212" r="10" fill="#111827"/>`;
  }
}

interface SpecItem {
  ar: string;
  fr: string;
  en: string;
  glyph?: string;
}

const DEFAULT_HINTS: NumberHint[] = [
  { x: 200, y: 155, colorIndex: 2 },
  { x: 200, y: 245, colorIndex: 3 },
  { x: 140, y: 220, colorIndex: 5 },
  { x: 260, y: 220, colorIndex: 1 },
];

const DIFFS: Difficulty[] = ['easy', 'medium', 'advanced'];

function buildCategoryPages(
  category: CategoryId,
  items: SpecItem[],
  factBuilder: (name: LocalizedText) => LocalizedText,
  renderer: (idx: number, item: SpecItem) => string
): ColoringPage[] {
  return items.map((item, idx) => ({
    id: `ext_${category}_${idx + 1}`,
    category,
    difficulty: DIFFS[idx % DIFFS.length],
    name: { ar: item.ar, fr: item.fr, en: item.en },
    fact: factBuilder(item),
    svgInner: renderer(idx, item),
    numberHints: DEFAULT_HINTS.map((h, i) => ({
      x: h.x + ((idx + i) % 3) * 6 - 6,
      y: h.y,
      colorIndex: ((h.colorIndex + idx + i) % 8) + 1,
    })),
  }));
}

// 1. WILD ANIMALS (24 new)
const WILD_ITEMS: SpecItem[] = [
  { ar: 'ذئب ودود', fr: 'Loup ami', en: 'Friendly Wolf' },
  { ar: 'كوالا نائم', fr: 'Koala', en: 'Sleepy Koala' },
  { ar: 'فرس النهر', fr: 'Hippopotame', en: 'Hippo' },
  { ar: 'قنفذ صغير', fr: 'Hérisson', en: 'Hedgehog' },
  { ar: 'غزال رشيق', fr: 'Cerf', en: 'Forest Deer' },
  { ar: 'راكون مرح', fr: 'Raton laveur', en: 'Raccoon' },
  { ar: 'فهد سريع', fr: 'Guépard', en: 'Cheetah' },
  { ar: 'دب قطبي', fr: 'Ours polaire', en: 'Polar Bear' },
  { ar: 'وحيد القرن', fr: 'Rhinocéros', en: 'Rhino' },
  { ar: 'سنجاب الغابة', fr: 'Écureuil', en: 'Squirrel' },
  { ar: 'رنة الشتاء', fr: 'Renne', en: 'Reindeer' },
  { ar: 'ثعلب القطب', fr: 'Renard polaire', en: 'Arctic Fox' },
  { ar: 'غوريلا لطيفة', fr: 'Gorille', en: 'Gentle Gorilla' },
  { ar: 'كسلان مرح', fr: 'Paresseux', en: 'Smiling Sloth' },
  { ar: 'ليمور مخطط', fr: 'Lémurien', en: 'Lemur' },
  { ar: 'ظبي الصحراء', fr: 'Gazelle', en: 'Gazelle' },
  { ar: 'نمر ثلجي', fr: 'Léopard des neiges', en: 'Snow Leopard' },
  { ar: 'أسد صغير', fr: 'Lionceau', en: 'Baby Lion' },
  { ar: 'جمل الصحراء', fr: 'Chameau', en: 'Desert Camel' },
  { ar: 'فيل صغير', fr: 'Éléphanteau', en: 'Baby Elephant' },
  { ar: 'زرافة مرحة', fr: 'Girafon', en: 'Happy Giraffe' },
  { ar: 'باندا صغيرة', fr: 'Bébé panda', en: 'Baby Panda' },
  { ar: 'كنغر قافز', fr: 'Kangourou sauteur', en: 'Hopping Kangaroo' },
  { ar: 'دب العسل', fr: 'Ours brun', en: 'Honey Bear' },
];

// 2. PETS & FARM (24 new)
const PET_ITEMS: SpecItem[] = [
  { ar: 'قطة في سلة', fr: 'Chaton panier', en: 'Basket Kitten' },
  { ar: 'جرو وعظمة', fr: 'Chiot et os', en: 'Puppy & Bone' },
  { ar: 'أرنب وجزرة', fr: 'Lapin carotte', en: 'Bunny & Carrot' },
  { ar: 'مهر المزرعة', fr: 'Poney', en: 'Farm Pony' },
  { ar: 'حمل صوفي', fr: 'Agneau', en: 'Fluffy Lamb' },
  { ar: 'قطة نائمة', fr: 'Chat endormi', en: 'Sleepy Cat' },
  { ar: 'كلب الحديقة', fr: 'Chien du jardin', en: 'Garden Dog' },
  { ar: 'أرنب أبيض', fr: 'Lapin blanc', en: 'Snow Bunny' },
  { ar: 'حصان صغير', fr: 'Petit cheval', en: 'Little Horse' },
  { ar: 'ألبكا لطيف', fr: 'Alpaga', en: 'Cute Alpaca' },
  { ar: 'قطة بفيونكة', fr: 'Chat à ruban', en: 'Ribbon Kitty' },
  { ar: 'جرو مرح', fr: 'Chiot joyeux', en: 'Playful Pup' },
  { ar: 'أرنب الربيع', fr: 'Lapin printemps', en: 'Spring Bunny' },
  { ar: 'مهر البستان', fr: 'Poney du pré', en: 'Meadow Pony' },
  { ar: 'خروف مبتسم', fr: 'Mouton souriant', en: 'Smiling Sheep' },
  { ar: 'قطة القمر', fr: 'Chat de lune', en: 'Moon Cat' },
  { ar: 'كلب النزهة', fr: 'Chien promeneur', en: 'Walking Dog' },
  { ar: 'أرنب القفز', fr: 'Lapin sauteur', en: 'Jumping Bunny' },
  { ar: 'حصان السباق', fr: 'Cheval galop', en: 'Galloping Pony' },
  { ar: 'ماعز الجبل', fr: 'Chevreau', en: 'Baby Goat' },
  { ar: 'قطة النجوم', fr: 'Chat étoilé', en: 'Starry Kitty' },
  { ar: 'جرو الحديقة', fr: 'Chiot fidèle', en: 'Loyal Puppy' },
  { ar: 'أرنب الأزهار', fr: 'Lapin fleuri', en: 'Flower Bunny' },
  { ar: 'حمل الربيع', fr: 'Agneau doux', en: 'Soft Lamb' },
];

// 3. BIRDS (23 new)
const BIRD_ITEMS: SpecItem[] = [
  { ar: 'عصفور الربيع', fr: 'Oiseau printemps', en: 'Spring Bird' },
  { ar: 'طائر الطوقان', fr: 'Toucan', en: 'Toucan' },
  { ar: 'كتكوت صغير', fr: 'Poussin', en: 'Baby Chick' },
  { ar: 'طائر محلق', fr: 'Oiseau volant', en: 'Soaring Bird' },
  { ar: 'بومة القمر', fr: 'Hibou de nuit', en: 'Night Owl' },
  { ar: 'حمامة السلام', fr: 'Colombe', en: 'Peace Dove' },
  { ar: 'طائر الطنان', fr: 'Colibri', en: 'Hummingbird' },
  { ar: 'ديك الصباح', fr: 'Coq', en: 'Rooster' },
  { ar: 'بطة صغيرة', fr: 'Caneton', en: 'Duckling' },
  { ar: 'سنونو سريع', fr: 'Hirondelle', en: 'Swallow' },
  { ar: 'بلبل مغرد', fr: 'Rossignol', en: 'Songbird' },
  { ar: 'ببغاء الجزر', fr: 'Perroquet île', en: 'Island Parrot' },
  { ar: 'نورس البحر', fr: 'Mouette', en: 'Seagull' },
  { ar: 'بومة النجوم', fr: 'Hibou étoilé', en: 'Starry Owl' },
  { ar: 'عصفور الحديقة', fr: 'Rouge-gorge', en: 'Garden Robin' },
  { ar: 'طائر الكوكاتو', fr: 'Cacatoès', en: 'Cockatoo' },
  { ar: 'إوزة لطيفة', fr: 'Oie', en: 'Gentle Goose' },
  { ar: 'لقلق طويل', fr: 'Cigogne', en: 'Stork' },
  { ar: 'بطريق الجليد', fr: 'Manchot', en: 'Ice Penguin' },
  { ar: 'عصفور التوت', fr: 'Oiseau des bois', en: 'Woodland Bird' },
  { ar: 'طاووس صغير', fr: 'Petit paon', en: 'Little Peacock' },
  { ar: 'صقر السماء', fr: 'Faucon', en: 'Sky Falcon' },
  { ar: 'بومة الحكمة', fr: 'Chouette', en: 'Wise Owl' },
];

// 4. SEA CREATURES (24 new)
const SEA_ITEMS: SpecItem[] = [
  { ar: 'سمكة مخططة', fr: 'Poisson rayé', en: 'Striped Fish' },
  { ar: 'سمكة المنتفخ', fr: 'Poisson-globe', en: 'Pufferfish' },
  { ar: 'صدفة واللؤلؤة', fr: 'Coquillage perle', en: 'Pearl Shell' },
  { ar: 'ناروال القطب', fr: 'Narval', en: 'Narwhal' },
  { ar: 'راي البحر', fr: 'Raie manta', en: 'Manta Ray' },
  { ar: 'سمكة ذهبية', fr: 'Poisson rouge', en: 'Goldfish' },
  { ar: 'فقمة مرحة', fr: 'Phoque', en: 'Happy Seal' },
  { ar: 'صدفة حلزونية', fr: 'Conque', en: 'Spiral Shell' },
  { ar: 'حوت صغير', fr: 'Baleineau', en: 'Baby Whale' },
  { ar: 'سلحفاة المرجان', fr: 'Tortue corail', en: 'Coral Turtle' },
  { ar: 'سمكة الفراشة', fr: 'Poisson-papillon', en: 'Butterfly Fish' },
  { ar: 'قنديل مضيء', fr: 'Méduse brillante', en: 'Glowing Jelly' },
  { ar: 'نجم المرجان', fr: 'Étoile corail', en: 'Coral Starfish' },
  { ar: 'سلطعون الشاطئ', fr: 'Crabe plage', en: 'Beach Crab' },
  { ar: 'فرس البحر الذهبي', fr: 'Hippocampe doré', en: 'Golden Seahorse' },
  { ar: 'سمكة قوس قزح', fr: 'Poisson arc-en-ciel', en: 'Rainbow Fish' },
  { ar: 'أخطبوط صغير', fr: 'Petite pieuvre', en: 'Baby Octopus' },
  { ar: 'دولفين القفز', fr: 'Dauphin sauteur', en: 'Leaping Dolphin' },
  { ar: 'مرجان البحار', fr: 'Récif corail', en: 'Ocean Coral' },
  { ar: 'سمكة ملاك', fr: 'Poisson-ange', en: 'Angelfish' },
  { ar: 'قرش مبتسم', fr: 'Requin gentil', en: 'Smiling Shark' },
  { ar: 'قوقع البحر', fr: 'Escargot de mer', en: 'Sea Snail' },
  { ar: 'بطل الأعماق', fr: 'Poisson bleu', en: 'Deep Sea Fish' },
  { ar: 'لؤلؤة المحيط', fr: 'Perle océan', en: 'Ocean Pearl' },
];

// 5. FRUITS (23 new)
const FRUIT_ITEMS: SpecItem[] = [
  { ar: 'خوخ لذيذ', fr: 'Pêche', en: 'Sweet Peach' },
  { ar: 'شريحة ليمون', fr: 'Rondelle citron', en: 'Lemon Slice' },
  { ar: 'سلة فواكه', fr: 'Corbeille fruits', en: 'Fruit Bowl' },
  { ar: 'نصف كيوي', fr: 'Kiwi', en: 'Kiwi Slice' },
  { ar: 'جوز الهند', fr: 'Noix de coco', en: 'Coconut Drink' },
  { ar: 'برقوق حلو', fr: 'Prune', en: 'Plum' },
  { ar: 'ليمون أخضر', fr: 'Citron vert', en: 'Lime Slice' },
  { ar: 'رمان أحمر', fr: 'Grenade', en: 'Pomegranate' },
  { ar: 'تين حلو', fr: 'Figue', en: 'Fig' },
  { ar: 'توت أزرق', fr: 'Myrtilles', en: 'Blueberries' },
  { ar: 'مشمش ذهبي', fr: 'Abricot', en: 'Apricot' },
  { ar: 'جريب فروت', fr: 'Pamplemousse', en: 'Grapefruit' },
  { ar: 'طبق الصيف', fr: 'Bol d’été', en: 'Summer Bowl' },
  { ar: 'بابايا', fr: 'Papaye', en: 'Papaya' },
  { ar: 'جوافة', fr: 'Goyave', en: 'Guava' },
  { ar: 'أفوكادو مبتسم', fr: 'Avocat', en: 'Happy Avocado' },
  { ar: 'شمام منعش', fr: 'Melon', en: 'Melon' },
  { ar: 'توت العليق', fr: 'Framboise', en: 'Raspberry' },
  { ar: 'سفرجل', fr: 'Coing', en: 'Quince' },
  { ar: 'نكتارين', fr: 'Nectarine', en: 'Nectarine' },
  { ar: 'تفاح أخضر', fr: 'Pomme verte', en: 'Green Apple' },
  { ar: 'برتقال مقشر', fr: 'Clémentine', en: 'Clementine' },
  { ar: 'عصير فواكه', fr: 'Cocktail fruits', en: 'Fruit Punch' },
];

// 6. VEGETABLES (23 new)
const VEG_ITEMS: SpecItem[] = [
  { ar: 'فطر الغابة', fr: 'Champignon', en: 'Forest Mushroom' },
  { ar: 'فجل أحمر', fr: 'Radis', en: 'Radish' },
  { ar: 'بازلاء خضراء', fr: 'Petits pois', en: 'Pea Pod' },
  { ar: 'ملفوف طازج', fr: 'Chou', en: 'Cabbage' },
  { ar: 'سلة خضر', fr: 'Panier légumes', en: 'Veggie Basket' },
  { ar: 'لفت أبيض', fr: 'Navet', en: 'Turnip' },
  { ar: 'كوسا خضراء', fr: 'Courgette', en: 'Zucchini' },
  { ar: 'قرنبيط', fr: 'Chou-fleur', en: 'Cauliflower' },
  { ar: 'سبانخ', fr: 'Épinards', en: 'Spinach' },
  { ar: 'شمندر', fr: 'Betterave', en: 'Beetroot' },
  { ar: 'خرشوف', fr: 'Artichaut', en: 'Artichoke' },
  { ar: 'خس طازج', fr: 'Laitue', en: 'Lettuce' },
  { ar: 'ثوم لطيف', fr: 'Ail', en: 'Garlic' },
  { ar: 'فاصوليا', fr: 'Haricots', en: 'Green Beans' },
  { ar: 'بطاطا حلوة', fr: 'Patate douce', en: 'Sweet Potato' },
  { ar: 'فطر منقط', fr: 'Champignon pois', en: 'Spotted Mushroom' },
  { ar: 'بقدونس', fr: 'Persil', en: 'Parsley' },
  { ar: 'كرفس', fr: 'Céleri', en: 'Celery' },
  { ar: 'كراث', fr: 'Poireau', en: 'Leek' },
  { ar: 'هليون', fr: 'Asperge', en: 'Asparagus' },
  { ar: 'بامية', fr: 'Gombo', en: 'Okra' },
  { ar: 'حقل الخضر', fr: 'Potager', en: 'Garden Harvest' },
  { ar: 'بازلاء مبتسمة', fr: 'Cosses pois', en: 'Smiling Peas' },
];

// 7. TRANSPORT (24 new)
const TRANS_ITEMS: SpecItem[] = [
  { ar: 'منطاد هوائي', fr: 'Montgolfière', en: 'Hot Air Balloon' },
  { ar: 'شاحنة قلابة', fr: 'Camion benne', en: 'Dump Truck' },
  { ar: 'سكوتر مرح', fr: 'Trottinette', en: 'Scooter' },
  { ar: 'ترام المدينة', fr: 'Tramway', en: 'City Tram' },
  { ar: 'باخرة كبيرة', fr: 'Paquebot', en: 'Cruise Ship' },
  { ar: 'منطاد قوس قزح', fr: 'Ballon céleste', en: 'Sky Balloon' },
  { ar: 'جرار زراعي', fr: 'Tracteur', en: 'Farm Tractor' },
  { ar: 'دراجة نارية', fr: 'Moto', en: 'Motorbike' },
  { ar: 'مترو سريع', fr: 'Métro', en: 'Subway Train' },
  { ar: 'سفينة رحلات', fr: 'Ferry', en: 'Ferry Boat' },
  { ar: 'منطاد النجوم', fr: 'Ballon étoiles', en: 'Star Balloon' },
  { ar: 'حفارة البناء', fr: 'Pelleteuse', en: 'Excavator' },
  { ar: 'سيارة شرطة', fr: 'Voiture police', en: 'Police Car' },
  { ar: 'إسعاف سريع', fr: 'Ambulance', en: 'Ambulance' },
  { ar: 'زورق سريع', fr: 'Bateau moteur', en: 'Speedboat' },
  { ar: 'طائرة ورقية', fr: 'Planeur', en: 'Glider Plane' },
  { ar: 'شاحنة آيس كريم', fr: 'Camion glaces', en: 'Ice Cream Truck' },
  { ar: 'سيارة جيب', fr: '4x4 Safari', en: 'Safari Jeep' },
  { ar: 'قطار سريع', fr: 'TGV', en: 'Bullet Train' },
  { ar: 'تلفريك الجبل', fr: 'Téléphérique', en: 'Cable Car' },
  { ar: 'يخت أنيق', fr: 'Yacht', en: 'Yacht' },
  { ar: 'عربة سباق', fr: 'Kart', en: 'Go-Kart' },
  { ar: 'قارب التجديف', fr: 'Barque', en: 'Rowboat' },
  { ar: 'طائرة بحرية', fr: 'Hydravion', en: 'Seaplane' },
];

// 8. LETTERS & NUMBERS (24 new: remaining Arabic/English/Numbers)
const LN_ITEMS: SpecItem[] = [
  { ar: 'حرف التاء (ت)', fr: 'Lettre Taa (ت)', en: 'Arabic Taa (ت)', glyph: 'ت' },
  { ar: 'حرف الثاء (ث)', fr: 'Lettre Thaa (ث)', en: 'Arabic Thaa (ث)', glyph: 'ث' },
  { ar: 'حرف الحاء (ح)', fr: 'Lettre Haa (ح)', en: 'Arabic Haa (ح)', glyph: 'ح' },
  { ar: 'حرف الخاء (خ)', fr: 'Lettre Khaa (خ)', en: 'Arabic Khaa (خ)', glyph: 'خ' },
  { ar: 'حرف الدال (د)', fr: 'Lettre Dal (د)', en: 'Arabic Dal (د)', glyph: 'د' },
  { ar: 'حرف الراء (ر)', fr: 'Lettre Raa (ر)', en: 'Arabic Raa (ر)', glyph: 'ر' },
  { ar: 'حرف السين (س)', fr: 'Lettre Seen (س)', en: 'Arabic Seen (س)', glyph: 'س' },
  { ar: 'حرف الشين (ش)', fr: 'Lettre Sheen (ش)', en: 'Arabic Sheen (ش)', glyph: 'ش' },
  { ar: 'حرف الصاد (ص)', fr: 'Lettre Sad (ص)', en: 'Arabic Sad (ص)', glyph: 'ص' },
  { ar: 'حرف العين (ع)', fr: 'Lettre Ain (ع)', en: 'Arabic Ain (ع)', glyph: 'ع' },
  { ar: 'حرف الميم (م)', fr: 'Lettre Meem (م)', en: 'Arabic Meem (م)', glyph: 'م' },
  { ar: 'حرف النون (ن)', fr: 'Lettre Noon (ن)', en: 'Arabic Noon (ن)', glyph: 'ن' },
  { ar: 'حرف D', fr: 'Lettre D', en: 'Letter D', glyph: 'D' },
  { ar: 'حرف E', fr: 'Lettre E', en: 'Letter E', glyph: 'E' },
  { ar: 'حرف F', fr: 'Lettre F', en: 'Letter F', glyph: 'F' },
  { ar: 'حرف G', fr: 'Lettre G', en: 'Letter G', glyph: 'G' },
  { ar: 'حرف H', fr: 'Lettre H', en: 'Letter H', glyph: 'H' },
  { ar: 'حرف M', fr: 'Lettre M', en: 'Letter M', glyph: 'M' },
  { ar: 'الرقم 4', fr: 'Chiffre 4', en: 'Number 4', glyph: '4' },
  { ar: 'الرقم 6', fr: 'Chiffre 6', en: 'Number 6', glyph: '6' },
  { ar: 'الرقم 7', fr: 'Chiffre 7', en: 'Number 7', glyph: '7' },
  { ar: 'الرقم 8', fr: 'Chiffre 8', en: 'Number 8', glyph: '8' },
  { ar: 'الرقم 9', fr: 'Chiffre 9', en: 'Number 9', glyph: '9' },
  { ar: 'الرقم 10', fr: 'Nombre 10', en: 'Number 10', glyph: '10' },
];

// 9. SHAPES (23 new mandalas & geometric stars)
const SHAPE_ITEMS: SpecItem[] = Array.from({ length: 23 }, (_, i) => ({
  ar: `ماندالا هندسية ${i + 1}`,
  fr: `Mandala géométrique ${i + 1}`,
  en: `Geometric Mandala ${i + 1}`,
}));

// 10. NATURE (23 new)
const NATURE_ITEMS: SpecItem[] = [
  { ar: 'عباد الشمس', fr: 'Tournesol', en: 'Sunflower' },
  { ar: 'شجرة الصنوبر', fr: 'Sapin', en: 'Pine Tree' },
  { ar: 'جزيرة النخيل', fr: 'Île palmier', en: 'Palm Island' },
  { ar: 'فراشة الربيع', fr: 'Papillon', en: 'Butterfly' },
  { ar: 'خيمة التخييم', fr: 'Tente camping', en: 'Camping Tent' },
  { ar: 'زهرة الأقحوان', fr: 'Marguerite', en: 'Daisy Flower' },
  { ar: 'غابة الصنوبر', fr: 'Forêt', en: 'Pine Woods' },
  { ar: 'شاطئ استوائي', fr: 'Plage', en: 'Sunny Beach' },
  { ar: 'فراشة الزهور', fr: 'Papillon fleuri', en: 'Flower Butterfly' },
  { ar: 'معسكر الجبل', fr: 'Campagne', en: 'Mountain Camp' },
  { ar: 'نبات الصبار', fr: 'Plante verte', en: 'Garden Plant' },
  { ar: 'زهرة اللوتس', fr: 'Lotus', en: 'Lotus Blossom' },
  { ar: 'بركان هادئ', fr: 'Volcan', en: 'Gentle Volcano' },
  { ar: 'ندفة ثلج', fr: 'Flocon de neige', en: 'Snowflake' },
  { ar: 'سحابة ممطرة', fr: 'Nuage de pluie', en: 'Rain Cloud' },
  { ar: 'شروق الشمس', fr: 'Lever de soleil', en: 'Sunrise Hills' },
  { ar: 'أوراق الربيع', fr: 'Feuilles vertes', en: 'Spring Leaves' },
  { ar: 'حقل الخزامى', fr: 'Lavande', en: 'Lavender Field' },
  { ar: 'بستان التفاح', fr: 'Verger', en: 'Apple Orchard' },
  { ar: 'بحيرة هادئة', fr: 'Lac calme', en: 'Calm Lake' },
  { ar: 'واحة صحراوية', fr: 'Oasis', en: 'Desert Oasis' },
  { ar: 'نهر الغابة', fr: 'Rivière forêt', en: 'Forest River' },
  { ar: 'أغصان الربيع', fr: 'Rameau fleuri', en: 'Blossom Branch' },
];

// 11. PROFESSIONS (23 new)
const PROF_ITEMS: SpecItem[] = [
  { ar: 'عالم صغير', fr: 'Scientifique', en: 'Scientist' },
  { ar: 'ممرضة لطيفة', fr: 'Infirmière', en: 'Nurse' },
  { ar: 'موسيقار مبدع', fr: 'Musicien', en: 'Musician' },
  { ar: 'حارس الحديقة', fr: 'Garde forestier', en: 'Park Ranger' },
  { ar: 'خباز ماهر', fr: 'Boulanger', en: 'Baker' },
  { ar: 'طبيب أسنان', fr: 'Dentiste', en: 'Dentist' },
  { ar: 'كيميائي شاب', fr: 'Chimiste', en: 'Chemist' },
  { ar: 'سائق حافلة', fr: 'Chauffeur', en: 'Bus Driver' },
  { ar: 'عازف جيتار', fr: 'Guitariste', en: 'Guitarist' },
  { ar: 'مصور محترف', fr: 'Photographe', en: 'Photographer' },
  { ar: 'ميكانيكي سيارات', fr: 'Mécanicien', en: 'Mechanic' },
  { ar: 'طبيب بيطري', fr: 'Vétérinaire', en: 'Veterinarian' },
  { ar: 'قبطان سفينة', fr: 'Capitaine', en: 'Ship Captain' },
  { ar: 'بستاني نشيط', fr: 'Jardinier', en: 'Gardener' },
  { ar: 'نجار مبدع', fr: 'Menuisier', en: 'Carpenter' },
  { ar: 'مخترع صغير', fr: 'Inventeur', en: 'Inventor' },
  { ar: 'ساعي البريد', fr: 'Facteur', en: 'Mail Carrier' },
  { ar: 'لاعب كرة', fr: 'Sportif', en: 'Athlete' },
  { ar: 'طباخة الحلويات', fr: 'Pâtissière', en: 'Pastry Chef' },
  { ar: 'حكم المباراة', fr: 'Arbitre', en: 'Referee' },
  { ar: 'أمين المكتبة', fr: 'Bibliothécaire', en: 'Librarian' },
  { ar: 'فلكي النجوم', fr: 'Astronome', en: 'Astronomer' },
  { ar: 'مصمم ألعاب', fr: 'Créateur', en: 'Toy Designer' },
];

// 12. SPACE (23 new)
const SPACE_ITEMS: SpecItem[] = [
  { ar: 'كوكب الحلقات', fr: 'Planète anneaux', en: 'Ringed Planet' },
  { ar: 'قمر صناعي', fr: 'Satellite', en: 'Satellite' },
  { ar: 'خوذة الفضاء', fr: 'Casque spatial', en: 'Space Helmet' },
  { ar: 'عربة القمر', fr: 'Rover lunaire', en: 'Moon Rover' },
  { ar: 'كوكب المريخ', fr: 'Mars', en: 'Planet Mars' },
  { ar: 'كوكب المشتري', fr: 'Jupiter', en: 'Jupiter' },
  { ar: 'محطة الفضاء', fr: 'Station spatiale', en: 'Space Station' },
  { ar: 'نجم الشمال', fr: 'Étoile du nord', en: 'North Star' },
  { ar: 'كوكب الزهرة', fr: 'Vénus', en: 'Venus' },
  { ar: 'نيزك صغير', fr: 'Météore', en: 'Meteor' },
  { ar: 'مجرة الحلزون', fr: 'Galaxie', en: 'Spiral Galaxy' },
  { ar: 'مسبار آلي', fr: 'Sonde spatiale', en: 'Space Probe' },
  { ar: 'كوكب نبتون', fr: 'Neptune', en: 'Neptune' },
  { ar: 'كوكب أورانوس', fr: 'Uranus', en: 'Uranus' },
  { ar: 'كوكب عطارد', fr: 'Mercure', en: 'Mercury' },
  { ar: 'مركبة الهبوط', fr: 'Module lunaire', en: 'Lunar Lander' },
  { ar: 'صاروخ الاستكشاف', fr: 'Fusée explorer', en: 'Explorer Rocket' },
  { ar: 'كوكب مبتسم', fr: 'Planète souriante', en: 'Smiling Planet' },
  { ar: 'كوكب بلوتو', fr: 'Pluton', en: 'Pluto' },
  { ar: 'سماء المجرات', fr: 'Ciel étoilé', en: 'Starry Sky' },
  { ar: 'درب التبانة', fr: 'Voie lactée', en: 'Milky Way' },
  { ar: 'روبوت الفضاء', fr: 'Robot spatial', en: 'Space Robot' },
  { ar: 'بوصلة النجوم', fr: 'Boussole étoiles', en: 'Star Compass' },
];

// 13. DINOSAURS (23 new)
const DINO_ITEMS: SpecItem[] = [
  { ar: 'ديبلودوكس', fr: 'Diplodocus', en: 'Diplodocus' },
  { ar: 'ألوصورس', fr: 'Allosaure', en: 'Allosaurus' },
  { ar: 'أثر قدم ديناصور', fr: 'Empreinte dino', en: 'Dino Footprint' },
  { ar: 'ديناصور مبتسم', fr: 'Dino souriant', en: 'Smiling Dino' },
  { ar: 'باراصورولوفس', fr: 'Parasaurolophus', en: 'Parasaur' },
  { ar: 'إيغوانودون', fr: 'Iguanodon', en: 'Iguanodon' },
  { ar: 'ديناصور الغابة', fr: 'Dino forêt', en: 'Jungle Dino' },
  { ar: 'صغير التي-ريكس', fr: 'Bébé T-Rex', en: 'Baby T-Rex' },
  { ar: 'برونتوصورس', fr: 'Brontosaure', en: 'Brontosaurus' },
  { ar: 'ستيغو صغير', fr: 'Bébé stégo', en: 'Baby Stego' },
  { ar: 'كومبسوغناثوس', fr: 'Compsognathus', en: 'Tiny Compy' },
  { ar: 'ديناصور السهول', fr: 'Dino des plaines', en: 'Plains Dino' },
  { ar: 'باتاغوتيتان', fr: 'Titanosaure', en: 'Titanosaur' },
  { ar: 'أباتوصورس', fr: 'Apatosaure', en: 'Apatosaurus' },
  { ar: 'كارنوتوروس', fr: 'Carnotaure', en: 'Carnotaurus' },
  { ar: 'تريسيراتوبس صغير', fr: 'Bébé tricératops', en: 'Baby Trike' },
  { ar: 'ديناصور البحيرات', fr: 'Dino lacustre', en: 'Lake Dino' },
  { ar: 'ديناصور البركان', fr: 'Dino volcan', en: 'Volcano Dino' },
  { ar: 'عش الديناصور', fr: 'Nid de dino', en: 'Dino Nest' },
  { ar: 'تيرانوصور ودود', fr: 'Dino ami', en: 'Friendly Dino' },
  { ar: 'ديناصور الربيع', fr: 'Dino printemps', en: 'Spring Dino' },
  { ar: 'ماياصورا', fr: 'Maiasaura', en: 'Maiasaura' },
  { ar: 'ديناصور القمر', fr: 'Dino lune', en: 'Moonlight Dino' },
];

// 14. FANTASY & STORIES (23 new)
const FANTASY_ITEMS: SpecItem[] = [
  { ar: 'برج الأميرة', fr: 'Tour princesse', en: 'Princess Tower' },
  { ar: 'عصا سحرية', fr: 'Baguette magique', en: 'Magic Wand' },
  { ar: 'صندوق الكنز', fr: 'Coffre au trésor', en: 'Treasure Chest' },
  { ar: 'مفتاح الأحلام', fr: 'Clé magique', en: 'Magic Key' },
  { ar: 'قصر السحاب', fr: 'Palais nuages', en: 'Cloud Palace' },
  { ar: 'مرآة سحرية', fr: 'Miroir magique', en: 'Magic Mirror' },
  { ar: 'نجمة الأمنيات', fr: 'Étoile des vœux', en: 'Wish Star' },
  { ar: 'عربة الأميرة', fr: 'Carrosse royal', en: 'Royal Carriage' },
  { ar: 'جسر قوس قزح', fr: 'Pont magique', en: 'Rainbow Bridge' },
  { ar: 'تنين صغير', fr: 'Bébé dragon', en: 'Baby Dragon' },
  { ar: 'فانوس الحكايات', fr: 'Lanterne conte', en: 'Story Lantern' },
  { ar: 'بوابة الحديقة', fr: 'Portail secret', en: 'Secret Gate' },
  { ar: 'كتاب الأسرار', fr: 'Grimoire doux', en: 'Wonder Book' },
  { ar: 'مفتاح القلعة', fr: 'Clé du château', en: 'Castle Key' },
  { ar: 'كنز القراصنة', fr: 'Trésor des mers', en: 'Pirate Treasure' },
  { ar: 'برج النجوم', fr: 'Tour étoiles', en: 'Starlight Tower' },
  { ar: 'سيف الضوء', fr: 'Épée étoilée', en: 'Star Sword' },
  { ar: 'تاج الربيع', fr: 'Couronne fleurs', en: 'Flower Crown' },
  { ar: 'بساط الريح', fr: 'Tapis volant', en: 'Flying Carpet' },
  { ar: 'ساعة الخيال', fr: 'Horloge conte', en: 'Fairy Clock' },
  { ar: 'كرة الثلج', fr: 'Boule magique', en: 'Snow Globe' },
  { ar: 'عش العنقاء', fr: 'Phénix doux', en: 'Phoenix Nest' },
  { ar: 'قصر الرمال', fr: 'Château sable', en: 'Sand Castle' },
];

// 15. DAILY LIFE (23 new)
const DAILY_ITEMS: SpecItem[] = [
  { ar: 'كب كيك لذيذ', fr: 'Cupcake', en: 'Cupcake' },
  { ar: 'مثلجات الصيف', fr: 'Glace cornet', en: 'Ice Cream Cone' },
  { ar: 'علبة هدية', fr: 'Cadeau', en: 'Gift Box' },
  { ar: 'كوب مبتسم', fr: 'Tasse souriante', en: 'Smiling Mug' },
  { ar: 'ساعة منبه', fr: 'Réveil', en: 'Alarm Clock' },
  { ar: 'كعكة بالفراولة', fr: 'Tartelette', en: 'Berry Cupcake' },
  { ar: 'مخروط البوظة', fr: 'Cornet double', en: 'Double Scoop' },
  { ar: 'هدية العيد', fr: 'Paquet fête', en: 'Party Present' },
  { ar: 'كوب الحليب', fr: 'Bol de lait', en: 'Warm Milk Mug' },
  { ar: 'ساعة الحائط', fr: 'Horloge', en: 'Wall Clock' },
  { ar: 'مقلمة المدرسة', fr: 'Trousse', en: 'Pencil Case' },
  { ar: 'نظارات شمسية', fr: 'Lunettes soleil', en: 'Sunglasses' },
  { ar: 'قبعة الشتاء', fr: 'Bonnet', en: 'Winter Beanie' },
  { ar: 'قفازات دافئة', fr: 'Moufles', en: 'Cozy Mittens' },
  { ar: 'وسادة ناعمة', fr: 'Coussin', en: 'Soft Pillow' },
  { ar: 'زجاجة ماء', fr: 'Gourde', en: 'Water Bottle' },
  { ar: 'كعكة الشوكولاتة', fr: 'Gâteau cacao', en: 'Cocoa Cake' },
  { ar: 'دونات مرح', fr: 'Donut', en: 'Donut' },
  { ar: 'مصاصة حلوة', fr: 'Sucette', en: 'Lollipop' },
  { ar: 'كرة التنس', fr: 'Balle sport', en: 'Play Ball' },
  { ar: 'مظلة الحديقة', fr: 'Parasol', en: 'Sun Umbrella' },
  { ar: 'هاتف لعبة', fr: 'Jouet téléphone', en: 'Toy Phone' },
  { ar: 'كاميرا صغيرة', fr: 'Appareil photo', en: 'Kids Camera' },
];

export const PAGES_PART_4: ColoringPage[] = [
  ...buildCategoryPages(
    'wild_animals',
    WILD_ITEMS,
    (n) => ({
      ar: `حيوان بري رائع: ${n.ar}! لوّنه بألوانك المفضلة وتعلّم اسمه بثلاث لغات.`,
      fr: `Un animal sauvage fascinant : ${n.fr} ! Colorie-le selon ton imagination.`,
      en: `A wonderful wild animal: ${n.en}! Color it creatively and learn its name in 3 languages.`,
    }),
    (idx) => drawWildAnimal(idx, idx)
  ),
  ...buildCategoryPages(
    'pets',
    PET_ITEMS,
    (n) => ({
      ar: `صديق لطيف من الحيوانات الأليفة: ${n.ar}!`,
      fr: `Un compagnon doux et joueur : ${n.fr} !`,
      en: `A friendly pet & farm buddy: ${n.en}!`,
    }),
    (idx) => drawPet(idx, idx + 1)
  ),
  ...buildCategoryPages(
    'birds',
    BIRD_ITEMS,
    (n) => ({
      ar: `طائر جميل يحب التحليق: ${n.ar}!`,
      fr: `Un joli oiseau coloré : ${n.fr} !`,
      en: `A lovely feathered friend: ${n.en}!`,
    }),
    (idx) => drawBird(idx, idx + 2)
  ),
  ...buildCategoryPages(
    'sea',
    SEA_ITEMS,
    (n) => ({
      ar: `كائن بحري مذهل يعيش في المحيط: ${n.ar}!`,
      fr: `Une créature de l’océan : ${n.fr} !`,
      en: `An ocean creature living under the waves: ${n.en}!`,
    }),
    (idx) => drawSeaCreature(idx, idx + 10)
  ),
  ...buildCategoryPages(
    'fruits',
    FRUIT_ITEMS,
    (n) => ({
      ar: `فاكهة لذيذة ومفيدة للصحة: ${n.ar}!`,
      fr: `Un fruit savoureux plein de vitamines : ${n.fr} !`,
      en: `A yummy, vitamin-rich fruit: ${n.en}!`,
    }),
    (idx) => drawFruit(idx, idx + 2)
  ),
  ...buildCategoryPages(
    'vegetables',
    VEG_ITEMS,
    (n) => ({
      ar: `خضار طازج يمنح الجسم القوة والنشاط: ${n.ar}!`,
      fr: `Un légume frais bon pour la santé : ${n.fr} !`,
      en: `A fresh veggie that helps you grow strong: ${n.en}!`,
    }),
    (idx) => drawVegetable(idx, idx + 9)
  ),
  ...buildCategoryPages(
    'transport',
    TRANS_ITEMS,
    (n) => ({
      ar: `وسيلة نقل ممتعة للرحلات والمغامرات: ${n.ar}!`,
      fr: `Un moyen de transport amusant : ${n.fr} !`,
      en: `An exciting vehicle for fun journeys: ${n.en}!`,
    }),
    (idx) => drawTransport(idx, idx + 1)
  ),
  ...buildCategoryPages(
    'letters_numbers',
    LN_ITEMS,
    (n) => ({
      ar: `تعلّم شكل ونطق ${n.ar} أثناء التلوين الممتع!`,
      fr: `Apprends la forme et le son de : ${n.fr} !`,
      en: `Trace, color, and pronounce ${n.en}!`,
    }),
    (idx, item) => drawLetterNumber(item.glyph || 'A', idx + 3)
  ),
  ...buildCategoryPages(
    'shapes',
    SHAPE_ITEMS,
    (n) => ({
      ar: `نمط هندسي متناسق يساعد على التركيز والهدوء: ${n.ar}.`,
      fr: `Un motif géométrique apaisant pour se concentrer : ${n.fr}.`,
      en: `A calming symmetrical pattern to boost focus: ${n.en}.`,
    }),
    (idx) => drawShapePattern(idx, idx + 11)
  ),
  ...buildCategoryPages(
    'nature',
    NATURE_ITEMS,
    (n) => ({
      ar: `منظر جميل من الطبيعة الخلابة: ${n.ar}!`,
      fr: `Une merveille de la nature : ${n.fr} !`,
      en: `A peaceful scene from nature: ${n.en}!`,
    }),
    (idx) => drawNature(idx, idx + 4)
  ),
  ...buildCategoryPages(
    'professions',
    PROF_ITEMS,
    (n) => ({
      ar: `مهنة رائعة تخدم المجتمع: ${n.ar}!`,
      fr: `Un métier utile et passionnant : ${n.fr} !`,
      en: `A helpful community career: ${n.en}!`,
    }),
    (idx) => drawProfession(idx, idx + 5)
  ),
  ...buildCategoryPages(
    'space',
    SPACE_ITEMS,
    (n) => ({
      ar: `مغامرة مدهشة في الفضاء الواسع: ${n.ar}!`,
      fr: `Une aventure dans l’espace : ${n.fr} !`,
      en: `An exciting outer-space adventure: ${n.en}!`,
    }),
    (idx) => drawSpace(idx, idx + 8)
  ),
  ...buildCategoryPages(
    'dinosaurs',
    DINO_ITEMS,
    (n) => ({
      ar: `ديناصور لطيف من عصور ما قبل التاريخ: ${n.ar}!`,
      fr: `Un dinosaure rigolo de la préhistoire : ${n.fr} !`,
      en: `A friendly prehistoric dinosaur: ${n.en}!`,
    }),
    (idx) => drawDinosaur(idx, idx + 6)
  ),
  ...buildCategoryPages(
    'fantasy',
    FANTASY_ITEMS,
    (n) => ({
      ar: `عنصر ساحر من قصص الأطفال والخيال: ${n.ar}!`,
      fr: `Un trésor des contes et merveilles : ${n.fr} !`,
      en: `A magical storybook treasure: ${n.en}!`,
    }),
    (idx) => drawFantasy(idx, idx + 7)
  ),
  ...buildCategoryPages(
    'daily_life',
    DAILY_ITEMS,
    (n) => ({
      ar: `شيء مألوف ومحبب من حياتنا اليومية: ${n.ar}!`,
      fr: `Un objet familier de notre quotidien : ${n.fr} !`,
      en: `A familiar everyday favorite: ${n.en}!`,
    }),
    (idx) => drawDailyLife(idx, idx + 5)
  ),
];
