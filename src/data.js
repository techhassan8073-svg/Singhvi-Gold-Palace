// ===== Shop details — edit here to update the whole website =====
export const SHOP = {
  name: 'Singhvi Gold Palace',
  short: 'SGP',
  tagline: 'Timeless Gold. Trusted Purity.', // replace with your own tagline
  email: 'singhvigoldpalace@gmail.com',
  address: 'HKV Complex, Opposite Manappuram Gold Loan, Gandhi Bazar Main Road, Hassan - 573201',
  phones: ['9663473607', '9844488052'],
  whatsapp: '919663473607', // enquiries go to the first (primary) number
  hours: ['Mon – Sat : 10:30 AM – 8:30 PM', 'Sunday : 10:30 AM – 3:30 PM'],
  mapCoords: '13.0034043,76.0974985', // exact shop pin (from Google Maps)
  mapLink: 'https://maps.app.goo.gl/jduricYkzWHcwu8P6',
}

// Build a WhatsApp click-to-chat link with a pre-filled message
export const waLink = (text) =>
  `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`

// ===== Photos =====
// All photos live in /public/images. To change one, drop a new file there and update the path below.
const img = (name) => `/images/${name}.jpg`

// Top-of-page slideshow (tall photos look best). pos = part of the photo kept in view on phones
export const HERO_IMAGES = [
  { src: img('showroom-busts-5'), alt: 'Bridal necklace sets on display at Singhvi Gold Palace', pos: '50% 88%' },
  { src: img('showroom-busts-3'), alt: 'Gold haram and necklace sets in the showroom', pos: '50% 80%' },
  { src: img('necklace-display'), alt: 'Necklace display window', pos: '50% 50%' },
]

// pos = which part of the photo to keep in view when it is cropped
export const COLLECTIONS = [
  { title: 'Bridal Sets', desc: 'Temple-style choker, necklace & haram sets', img: img('bridal-set-1'), pos: 'center 75%' },
  { title: 'Necklaces & Harams', desc: 'Antique, Lakshmi & peacock designs', img: img('haram-set-5'), pos: 'center 80%' },
  { title: 'Bangles', desc: 'Handcrafted 22K gold bangles & kadas', img: img('bangles'), pos: 'center 55%' },
  { title: 'Jhumkas & Earrings', desc: 'Temple jhumkas with ruby & emerald stones', img: img('jhumkas'), pos: 'center 40%' },
  { title: 'Chains', desc: 'Men’s & women’s 916 gold chains', img: img('chains'), pos: 'center 45%' },
  { title: 'Ladies Rings', desc: 'Floral, stone-set & daily wear rings', img: img('ladies-rings'), pos: 'center 45%' },
  { title: 'Gents Rings', desc: 'Bold signet, stone & designer rings', img: img('gents-rings'), pos: 'center 45%' },
  { title: 'Bracelets', desc: 'Gents & ladies gold bracelets', img: img('gents-bracelets'), pos: 'center 40%' },
  { title: 'Silver Articles', desc: 'Pooja items, idols, kalash & gifts', img: img('silver-display'), pos: 'center 92%' },
]

// Bridal banner collage
export const BRIDAL_IMAGES = [img('necklace-set-2'), img('bridal-set-3'), img('necklace-set-4')]

export const GALLERY = [
  img('showroom-busts-3c'),
  img('pendants'),
  img('bridal-set-3b'),
  img('showroom-wall'),
  img('necklace-set-4b'),
  img('chains-2'),
  img('haram-set-5b'),
  img('silver-counter'),
  img('ladies-bracelets'),
  img('bridal-set-1b'),
  img('showroom-busts-5b'),
  img('silver-display-2'),
]

export const STORE_IMAGE = img('storefront')
export const STOREFRONT_IMAGE = img('storefront-2')

export const FEATURES = [
  { icon: '◆', title: 'BIS Hallmarked', desc: '100% certified purity on every piece of gold jewellery.' },
  { icon: '✦', title: 'Transparent Pricing', desc: 'Fair making charges and today’s gold rate — no hidden costs.' },
  { icon: '❖', title: 'Exquisite Craftsmanship', desc: 'Designs crafted by skilled artisans with generations of expertise.' },
  { icon: '⟳', title: 'Easy Exchange', desc: 'Hassle-free exchange of your old gold at the best value.' },
]

export const TESTIMONIALS = [
  { name: 'Priya R.', text: 'Bought my wedding set here — stunning designs and the staff made the whole experience so special.' },
  { name: 'Manjunath K.', text: 'Honest pricing and genuine hallmarked gold. Our family’s trusted jeweller in Hassan.' },
  { name: 'Lakshmi S.', text: 'Beautiful collection of bangles and earrings. Got exactly what I wanted for the festival.' },
]
