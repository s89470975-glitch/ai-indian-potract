
export const STYLE_OPTIONS = [
  { value: 'wear', label: 'Indian woman wearing the jewelry' },
  { value: 'hold', label: 'Indian woman holding the jewelry in hand' },
  { value: 'stand', label: 'Jewelry displayed on a professional jewelry stand' },
];

export const AGE_OPTIONS = [
  { value: 'Young (22–28)', label: 'Young (22–28)' },
  { value: 'Mature (35–45)', label: 'Mature (35–45)' },
  { value: 'Graceful (50+)', label: 'Graceful (50+)' },
];

export const OUTFIT_OPTIONS = [
  { value: 'traditional saree', label: 'Traditional Saree' },
  { value: 'bridal lehenga', label: 'Bridal Lehenga' },
  { value: 'Indo-western gown', label: 'Indo-Western Gown' },
  { value: 'casual kurti', label: 'Casual Kurti' },
];

export const BACKGROUND_OPTIONS = [
  { value: 'plain neutral studio (white, beige, grey, black)', label: 'Plain Neutral Studio' },
  { value: 'festive décor with warm golden lights', label: 'Festive Décor' },
  { value: 'outdoor natural light (garden, heritage, cultural)', label: 'Outdoor Natural Light' },
  { value: 'luxury fashion backdrop (velvet, spotlight, gradient)', label: 'Luxury Fashion Backdrop' },
];

export const LIGHTING_OPTIONS = [
    { value: 'soft studio lighting', label: 'Soft Studio Lighting'},
    { value: 'golden hour sunlight', label: 'Golden Hour Sunlight'},
    { value: 'festive warm glow', label: 'Festive Warm Glow'},
    { value: 'luxury spotlight', label: 'Luxury Spotlight'},
]

export const CAMERA_OPTIONS = [
  { value: 'close-up portrait', label: 'Close-up Portrait' },
  { value: 'mid-shot', label: 'Mid-shot' },
  { value: 'full body shot', label: 'Full Body' },
];

export const NEGATIVE_PROMPT = `
  low quality, blurry, duplicate jewelry, extra ornaments, wrong placement, 
  altered design, distorted hands, deformed fingers, extra body parts, 
  text, watermark, logo, signature, harsh shadows, overexposed, underexposed, 
  fake plastic look, cartoonish, CGI, unrealistic skin, crowded background, distracting props, 
  wrong ethnicity, non-Indian features
`;
