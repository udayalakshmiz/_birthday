/**
 * =========================================================================
 *  CUSTOM PHOTO STICKERS CONFIGURATION
 *  All 13 real transparent PNG cutout stickers saved in src/assets/stickers/
 *  - Couple stickers:  us-1.png .. us-6.png
 *  - His solo stickers: single-1.png .. single-3.png
 *  - Her solo stickers: her-1.png .. her-4.png
 * =========================================================================
 */

export const stickers = [
  // ---- OUR STICKERS (Couple Cutouts) ----
  {
    id: 'us-1',
    fileName: 'us-1.png',
    category: 'couple',
    label: 'Us #1',
    alt: 'Couple sticker hugging and winking with heart',
    size: 144,
    rotation: -6,
    animation: 'float',
    duration: 5.8,
    delay: 0,
  },
  {
    id: 'us-2',
    fileName: 'us-2.png',
    category: 'couple',
    label: 'Us #2',
    alt: 'Couple sticker kissing cheek with hearts',
    size: 142,
    rotation: 7,
    animation: 'sway',
    duration: 6.4,
    delay: 0.4,
  },
  {
    id: 'us-3',
    fileName: 'us-3.png',
    category: 'couple',
    label: 'Us #3',
    alt: 'Couple sticker resting chins on hands with hearts',
    size: 138,
    rotation: -8,
    animation: 'bob',
    duration: 5.5,
    delay: 0.8,
  },
  {
    id: 'us-4',
    fileName: 'us-4.png',
    category: 'couple',
    label: 'Us #4',
    alt: 'Couple sticker hugging with cute winking monkey',
    size: 136,
    rotation: 5,
    animation: 'float',
    duration: 6.1,
    delay: 0.2,
  },
  {
    id: 'us-5',
    fileName: 'us-5.png',
    category: 'couple',
    label: 'Us #5',
    alt: 'Couple sticker kissing cheek with wink and kiss mark',
    size: 140,
    rotation: -5,
    animation: 'sway',
    duration: 6.6,
    delay: 0.6,
  },
  {
    id: 'us-6',
    fileName: 'us-6.png',
    category: 'couple',
    label: 'Us #6',
    alt: 'Couple sticker hugging peacefully with eyes closed',
    size: 138,
    rotation: -6,
    animation: 'float',
    duration: 6.2,
    delay: 0.3,
  },

  // ---- HIS SOLO STICKERS ----
  {
    id: 'single-1',
    fileName: 'single-1.png',
    category: 'single',
    label: 'Him #1',
    alt: 'Solo sticker winking and pointing',
    size: 136,
    rotation: 6,
    animation: 'sway',
    duration: 6.0,
    delay: 0.3,
  },
  {
    id: 'single-2',
    fileName: 'single-2.png',
    category: 'single',
    label: 'Him #2',
    alt: 'Solo sticker smiling with eyes closed and hearts',
    size: 134,
    rotation: -7,
    animation: 'float',
    duration: 5.7,
    delay: 0.5,
  },
  {
    id: 'single-3',
    fileName: 'single-3.png',
    category: 'single',
    label: 'Him #3',
    alt: 'Solo sticker wearing sunglasses',
    size: 134,
    rotation: 6,
    animation: 'bob',
    duration: 5.4,
    delay: 0.9,
  },

  // ---- HER SOLO STICKERS ----
  {
    id: 'her-1',
    fileName: 'her-1.png',
    category: 'her',
    label: 'Her #1',
    alt: 'Solo sticker wearing sunglasses',
    size: 132,
    rotation: -5,
    animation: 'sway',
    duration: 6.3,
    delay: 0.1,
  },
  {
    id: 'her-2',
    fileName: 'her-2.png',
    category: 'her',
    label: 'Her #2',
    alt: 'Solo sticker making hand heart with hearts',
    size: 134,
    rotation: 8,
    animation: 'float',
    duration: 6.2,
    delay: 0.7,
  },
  {
    id: 'her-3',
    fileName: 'her-3.png',
    category: 'her',
    label: 'Her #3',
    alt: 'Solo sticker laughing with peace signs',
    size: 132,
    rotation: -6,
    animation: 'bob',
    duration: 5.8,
    delay: 1.0,
  },
  {
    id: 'her-4',
    fileName: 'her-4.png',
    category: 'her',
    label: 'Her #4',
    alt: 'Solo sticker winking and blowing a heart kiss',
    size: 130,
    rotation: 7,
    animation: 'sway',
    duration: 6.0,
    delay: 0.4,
  },
];

/** Look up a sticker by its id (falls back gracefully to the first sticker). */
export function getStickerById(id) {
  return stickers.find((item) => item.id === id) || stickers[0];
}
