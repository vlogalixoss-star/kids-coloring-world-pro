export interface ColorSwatch {
  hex: string;
  name?: { ar: string; fr: string; en: string };
}

export const COLOR_PALETTES = {
  // 32 Vibrant Colors
  vibrant: [
    '#FF3B30', '#FF5E3A', '#FF9500', '#FFCC00', '#FFE600', '#A4E600', '#34C759', '#00C7BE',
    '#00B4D8', '#007AFF', '#3F51B5', '#5856D6', '#8E44AD', '#AF52DE', '#FF2D55', '#FF6B8B',
    '#FF7F50', '#FFA500', '#FFD700', '#7CFC00', '#2ECC71', '#1ABC9C', '#00CED1', '#1E90FF',
    '#4169E1', '#6A5ACD', '#9B59B6', '#E84393', '#FD79A8', '#E17055', '#00B894', '#0984E3',
  ],
  // 28 Pastel Colors
  pastel: [
    '#FFD6E0', '#FFE5D9', '#FFF1C9', '#E2F0CB', '#C7F9CC', '#D0F4DE', '#C9F2FF', '#D6E4FF',
    '#E4D9FF', '#F3D9FA', '#FDE2E4', '#FAD2E1', '#FFF1E6', '#F0EFEB', '#DFE7FD', '#CDDAFD',
    '#BEE1E6', '#CAE9FF', '#FFCAD4', '#F4ACB7', '#FFDFD3', '#E0BBE4', '#957DAD', '#D291BC',
    '#FEC8D8', '#D4F0F0', '#CCE2CB', '#F6EAC2',
  ],
  // 24 Deep / Dark Colors
  dark: [
    '#8B0000', '#A52A2A', '#B22222', '#CC5500', '#B8860B', '#556B2F', '#006400', '#004D40',
    '#004B6B', '#002366', '#191970', '#311B92', '#4A148C', '#6A1B4D', '#880E4F', '#4E342E',
    '#3E2723', '#263238', '#1E293B', '#334155', '#475569', '#64748B', '#111827', '#000000',
  ],
  // 24 Nature, Skin & Earth Tones
  nature: [
    '#FFF5EB', '#FFE0BD', '#FCD5B5', '#F1C27D', '#E0AC69', '#C68642', '#8D5524', '#5C3317',
    '#F5E6CC', '#EAD2AC', '#D4A373', '#BC6C25', '#A3B18A', '#588157', '#3A5A40', '#344E41',
    '#A2D2FF', '#8ECAE6', '#219EBC', '#023047', '#FFB703', '#FB8500', '#E5E7EB', '#FFFFFF',
  ],
}; // Total: 32 + 28 + 24 + 24 = 108 colors!

export interface NumberPaletteColor {
  number: number;
  hex: string;
  label: { ar: string; fr: string; en: string };
}

export const NUMBER_MODE_PALETTE: NumberPaletteColor[] = [
  { number: 1, hex: '#FF3B30', label: { ar: 'أحمر', fr: 'Rouge', en: 'Red' } },
  { number: 2, hex: '#FFCC00', label: { ar: 'أصفر', fr: 'Jaune', en: 'Yellow' } },
  { number: 3, hex: '#007AFF', label: { ar: 'أزرق', fr: 'Bleu', en: 'Blue' } },
  { number: 4, hex: '#34C759', label: { ar: 'أخضر', fr: 'Vert', en: 'Green' } },
  { number: 5, hex: '#FF9500', label: { ar: 'برتقالي', fr: 'Orange', en: 'Orange' } },
  { number: 6, hex: '#AF52DE', label: { ar: 'بنفسجي', fr: 'Violet', en: 'Purple' } },
  { number: 7, hex: '#C68642', label: { ar: 'بني', fr: 'Marron', en: 'Brown' } },
  { number: 8, hex: '#FF6B8B', label: { ar: 'وردي', fr: 'Rose', en: 'Pink' } },
];

export const LEARN_COLORS = [
  { hex: '#FF3B30', ar: 'أحمر', fr: 'Rouge', en: 'Red', item: { ar: 'تفاحة', fr: 'Pomme', en: 'Apple' } },
  { hex: '#007AFF', ar: 'أزرق', fr: 'Bleu', en: 'Blue', item: { ar: 'حوت', fr: 'Baleine', en: 'Whale' } },
  { hex: '#FFCC00', ar: 'أصفر', fr: 'Jaune', en: 'Yellow', item: { ar: 'شمس', fr: 'Soleil', en: 'Sun' } },
  { hex: '#34C759', ar: 'أخضر', fr: 'Vert', en: 'Green', item: { ar: 'شجرة', fr: 'Arbre', en: 'Tree' } },
  { hex: '#FF9500', ar: 'برتقالي', fr: 'Orange', en: 'Orange', item: { ar: 'جزرة', fr: 'Carotte', en: 'Carrot' } },
  { hex: '#AF52DE', ar: 'بنفسجي', fr: 'Violet', en: 'Purple', item: { ar: 'عنب', fr: 'Raisin', en: 'Grapes' } },
  { hex: '#FF6B8B', ar: 'وردي', fr: 'Rose', en: 'Pink', item: { ar: 'فراولة', fr: 'Fraise', en: 'Strawberry' } },
  { hex: '#8D5524', ar: 'بني', fr: 'Marron', en: 'Brown', item: { ar: 'دب', fr: 'Ours', en: 'Bear' } },
  { hex: '#111827', ar: 'أسود', fr: 'Noir', en: 'Black', item: { ar: 'قلم', fr: 'Crayon', en: 'Pencil' } },
  { hex: '#F1F5F9', ar: 'أبيض', fr: 'Blanc', en: 'White', item: { ar: 'سحابة', fr: 'Nuage', en: 'Cloud' } },
];
