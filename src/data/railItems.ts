import biscuitFullBlouse from '../assets/images/rail/biscuit-full-sleeve-blouse.png'
import blackFullBlouse from '../assets/images/rail/black-full-sleeve-blouse.png'
import blueHalfBlouse from '../assets/images/rail/blue-half-sleeve-blouse.png'
import brightPinkFullBlouse from '../assets/images/rail/bright-pink-full-sleeve-blouse.png'
import brightRedFullBlouse from '../assets/images/rail/bright-red-full-sleeve-blouse.png'
import burntPinkSaree from '../assets/images/rail/burnt-pink-saree.png'
import creamHalfBlouse from '../assets/images/rail/cream-half-sleeve-blouse.png'
import darkPurpleSaree from '../assets/images/rail/dark-purple-saree.png'
import deepPurpleSaree from '../assets/images/rail/deep-purple-saree.png'
import elegantMagentaHalfSaree from '../assets/images/rail/elegant-magenta-ivory-half-saree-langa.png'
import emeraldIvoryHalfSaree from '../assets/images/rail/emerald-green-ivory-embroidered-half-saree-langa.png'
import greenFullBlouse from '../assets/images/rail/green-full-sleeve-blouse.png'
import halloweenOrangeSaree from '../assets/images/rail/halloween-orange-saree.png'
import lightPinkHalfBlouse from '../assets/images/rail/light-pink-half-sleeve-blouse.png'
import magentaSaree from '../assets/images/rail/magenta-saree.png'
import orangeHalfBlouse from '../assets/images/rail/orange-half-sleeve-blouse.png'
import purpleCreamHalfSaree from '../assets/images/rail/purple-and-cream-half-saree-langa.png'
import purpleFullBlouse from '../assets/images/rail/purple-full-sleeve-blouse.png'
import purpleLavenderHalfSaree from '../assets/images/rail/purple-lavender-half-saree-langa.png'
import redIvoryHalfSaree from '../assets/images/rail/red-ivory-half-saree-langa.png'
import royalBlueGoldHalfSaree from '../assets/images/rail/royal-blue-gold-bridal-half-saree-langa.png'
import rustOrangeSaree from '../assets/images/rail/rust-orange-saree.png'
import silverFullBlouse from '../assets/images/rail/silver-full-sleeve-blouse.png'
import tealGoldHalfSaree from '../assets/images/rail/teal-gold-half-saree-langa.png'
import yellowBlueHalfSaree from '../assets/images/rail/yellow-blue-half-saree-langa.png'
import yellowHalfBlouse from '../assets/images/rail/yellow-half-sleeve-blouse.png'
import yellowOrangeSaree from '../assets/images/rail/yellow-orange-saree.png'

export type RailCategory =
  | 'All pieces'
  | 'Silk Sarees'
  | 'Half Sarees'
  | 'Full-Sleeve Blouses'
  | 'Half-Sleeve Blouses'
  | 'Checked Sarees'
  | 'Zari & Brocade'

export type GarmentSilhouette =
  | 'silk-saree'
  | 'half-saree'
  | 'full-sleeve-blouse'
  | 'half-sleeve-blouse'

export type GarmentPattern = 'temple' | 'checks' | 'stripes' | 'brocade'

export interface RailItem {
  id: string
  name: string
  category: Exclude<RailCategory, 'All pieces'>
  tags: Exclude<RailCategory, 'All pieces'>[]
  silhouette: GarmentSilhouette
  pattern: GarmentPattern
  bodyColor: string
  borderColor: string
  zariColor: string
  price: number
  image: string
}

export const RAIL_CATEGORIES: RailCategory[] = [
  'All pieces',
  'Silk Sarees',
  'Half Sarees',
  'Full-Sleeve Blouses',
  'Half-Sleeve Blouses',
  'Checked Sarees',
  'Zari & Brocade',
]

export const RAIL_ITEMS: RailItem[] = [
  // --- Silk Sarees / Checked / Zari (7) ---
  {
    id: 'burnt-pink-saree',
    name: 'NOOLAM BURNT PINK ZARI STRIPE',
    category: 'Silk Sarees',
    tags: ['Silk Sarees', 'Checked Sarees'],
    silhouette: 'silk-saree',
    pattern: 'checks',
    bodyColor: '#c4184b',
    borderColor: '#d9a477',
    zariColor: '#f5d36c',
    price: 18600,
    image: burntPinkSaree,
  },
  {
    id: 'magenta-saree',
    name: 'NOOLAM MAGENTA TEMPLE BORDER',
    category: 'Silk Sarees',
    tags: ['Silk Sarees', 'Zari & Brocade'],
    silhouette: 'silk-saree',
    pattern: 'temple',
    bodyColor: '#c20e7a',
    borderColor: '#d48817',
    zariColor: '#f5d36c',
    price: 29400,
    image: magentaSaree,
  },
  {
    id: 'dark-purple-saree',
    name: 'NOOLAM DARK PURPLE ZARI',
    category: 'Silk Sarees',
    tags: ['Silk Sarees', 'Zari & Brocade'],
    silhouette: 'silk-saree',
    pattern: 'stripes',
    bodyColor: '#4c185e',
    borderColor: '#d4a648',
    zariColor: '#f5d36c',
    price: 26800,
    image: darkPurpleSaree,
  },
  {
    id: 'deep-purple-saree',
    name: 'NOOLAM DEEP PURPLE TEMPLE SILK',
    category: 'Silk Sarees',
    tags: ['Silk Sarees'],
    silhouette: 'silk-saree',
    pattern: 'temple',
    bodyColor: '#5e1a66',
    borderColor: '#b8862d',
    zariColor: '#e6be6a',
    price: 24500,
    image: deepPurpleSaree,
  },
  {
    id: 'halloween-orange-saree',
    name: 'NOOLAM FESTIVE ORANGE ZARI',
    category: 'Silk Sarees',
    tags: ['Silk Sarees', 'Zari & Brocade'],
    silhouette: 'silk-saree',
    pattern: 'brocade',
    bodyColor: '#e05a14',
    borderColor: '#8b5e1a',
    zariColor: '#f5d36c',
    price: 27900,
    image: halloweenOrangeSaree,
  },
  {
    id: 'rust-orange-saree',
    name: 'NOOLAM RUST ORANGE CHECKS',
    category: 'Checked Sarees',
    tags: ['Silk Sarees', 'Checked Sarees'],
    silhouette: 'silk-saree',
    pattern: 'checks',
    bodyColor: '#c84b18',
    borderColor: '#e8b923',
    zariColor: '#f5d36c',
    price: 19400,
    image: rustOrangeSaree,
  },
  {
    id: 'yellow-orange-saree',
    name: 'NOOLAM YELLOW ORANGE ZARI',
    category: 'Checked Sarees',
    tags: ['Silk Sarees', 'Checked Sarees'],
    silhouette: 'silk-saree',
    pattern: 'checks',
    bodyColor: '#e08e0b',
    borderColor: '#e6be6a',
    zariColor: '#f5d36c',
    price: 21200,
    image: yellowOrangeSaree,
  },

  // --- Half Sarees / Langa (8) ---
  {
    id: 'elegant-magenta-ivory-half-saree',
    name: 'NOOLAM MAGENTA IVORY HALF SAREE',
    category: 'Half Sarees',
    tags: ['Half Sarees', 'Zari & Brocade'],
    silhouette: 'half-saree',
    pattern: 'brocade',
    bodyColor: '#c4185b',
    borderColor: '#f5efe6',
    zariColor: '#e6be6a',
    price: 24800,
    image: elegantMagentaHalfSaree,
  },
  {
    id: 'emerald-ivory-half-saree',
    name: 'NOOLAM EMERALD IVORY EMBROIDERED LANGA',
    category: 'Half Sarees',
    tags: ['Half Sarees', 'Zari & Brocade'],
    silhouette: 'half-saree',
    pattern: 'temple',
    bodyColor: '#145a3a',
    borderColor: '#f5efe6',
    zariColor: '#f5d36c',
    price: 25600,
    image: emeraldIvoryHalfSaree,
  },
  {
    id: 'purple-cream-half-saree',
    name: 'NOOLAM PURPLE & CREAM HALF SAREE',
    category: 'Half Sarees',
    tags: ['Half Sarees'],
    silhouette: 'half-saree',
    pattern: 'temple',
    bodyColor: '#5c1d6b',
    borderColor: '#f5efe6',
    zariColor: '#e6be6a',
    price: 22900,
    image: purpleCreamHalfSaree,
  },
  {
    id: 'purple-lavender-half-saree',
    name: 'NOOLAM PURPLE LAVENDER LANGA',
    category: 'Half Sarees',
    tags: ['Half Sarees'],
    silhouette: 'half-saree',
    pattern: 'brocade',
    bodyColor: '#7b4397',
    borderColor: '#d9c2e9',
    zariColor: '#f5d36c',
    price: 23400,
    image: purpleLavenderHalfSaree,
  },
  {
    id: 'red-ivory-half-saree',
    name: 'NOOLAM RED IVORY HALF SAREE',
    category: 'Half Sarees',
    tags: ['Half Sarees'],
    silhouette: 'half-saree',
    pattern: 'temple',
    bodyColor: '#a81c2b',
    borderColor: '#f5efe6',
    zariColor: '#e6be6a',
    price: 24200,
    image: redIvoryHalfSaree,
  },
  {
    id: 'royal-blue-gold-half-saree',
    name: 'NOOLAM ROYAL BLUE GOLD BRIDAL LANGA',
    category: 'Half Sarees',
    tags: ['Half Sarees', 'Zari & Brocade'],
    silhouette: 'half-saree',
    pattern: 'brocade',
    bodyColor: '#1e38a8',
    borderColor: '#d4a648',
    zariColor: '#f5d36c',
    price: 27500,
    image: royalBlueGoldHalfSaree,
  },
  {
    id: 'teal-gold-half-saree',
    name: 'NOOLAM TEAL GOLD HALF SAREE',
    category: 'Half Sarees',
    tags: ['Half Sarees'],
    silhouette: 'half-saree',
    pattern: 'temple',
    bodyColor: '#136b75',
    borderColor: '#d4a648',
    zariColor: '#f5d36c',
    price: 23900,
    image: tealGoldHalfSaree,
  },
  {
    id: 'yellow-blue-half-saree',
    name: 'NOOLAM YELLOW BLUE PAVADA LANGA',
    category: 'Half Sarees',
    tags: ['Half Sarees'],
    silhouette: 'half-saree',
    pattern: 'temple',
    bodyColor: '#e09f1f',
    borderColor: '#1e38a8',
    zariColor: '#f5d36c',
    price: 22400,
    image: yellowBlueHalfSaree,
  },

  // --- Full-Sleeve Blouses (7) ---
  {
    id: 'emerald-full-blouse',
    name: 'NOOLAM EMERALD FULL-SLEEVE BLOUSE',
    category: 'Full-Sleeve Blouses',
    tags: ['Full-Sleeve Blouses'],
    silhouette: 'full-sleeve-blouse',
    pattern: 'temple',
    bodyColor: '#136b47',
    borderColor: '#d4a648',
    zariColor: '#f5d36c',
    price: 4800,
    image: greenFullBlouse,
  },
  {
    id: 'bright-pink-full-blouse',
    name: 'NOOLAM BRIGHT PINK FULL-SLEEVE BLOUSE',
    category: 'Full-Sleeve Blouses',
    tags: ['Full-Sleeve Blouses'],
    silhouette: 'full-sleeve-blouse',
    pattern: 'temple',
    bodyColor: '#e10d58',
    borderColor: '#e6be6a',
    zariColor: '#f5d36c',
    price: 4900,
    image: brightPinkFullBlouse,
  },
  {
    id: 'bright-red-full-blouse',
    name: 'NOOLAM BRIGHT RED FULL-SLEEVE BLOUSE',
    category: 'Full-Sleeve Blouses',
    tags: ['Full-Sleeve Blouses'],
    silhouette: 'full-sleeve-blouse',
    pattern: 'brocade',
    bodyColor: '#b81422',
    borderColor: '#d4a648',
    zariColor: '#f5d36c',
    price: 4950,
    image: brightRedFullBlouse,
  },
  {
    id: 'purple-full-blouse',
    name: 'NOOLAM PURPLE FULL-SLEEVE BLOUSE',
    category: 'Full-Sleeve Blouses',
    tags: ['Full-Sleeve Blouses'],
    silhouette: 'full-sleeve-blouse',
    pattern: 'temple',
    bodyColor: '#5c1d6b',
    borderColor: '#e6be6a',
    zariColor: '#f5d36c',
    price: 4750,
    image: purpleFullBlouse,
  },
  {
    id: 'black-full-blouse',
    name: 'NOOLAM BLACK FULL-SLEEVE BLOUSE',
    category: 'Full-Sleeve Blouses',
    tags: ['Full-Sleeve Blouses'],
    silhouette: 'full-sleeve-blouse',
    pattern: 'brocade',
    bodyColor: '#1e1c20',
    borderColor: '#d4a648',
    zariColor: '#f5d36c',
    price: 4650,
    image: blackFullBlouse,
  },
  {
    id: 'biscuit-full-blouse',
    name: 'NOOLAM BISCUIT FULL-SLEEVE BLOUSE',
    category: 'Full-Sleeve Blouses',
    tags: ['Full-Sleeve Blouses'],
    silhouette: 'full-sleeve-blouse',
    pattern: 'temple',
    bodyColor: '#d9c19d',
    borderColor: '#b8862d',
    zariColor: '#e6be6a',
    price: 4600,
    image: biscuitFullBlouse,
  },
  {
    id: 'silver-full-blouse',
    name: 'NOOLAM SILVER FULL-SLEEVE BLOUSE',
    category: 'Full-Sleeve Blouses',
    tags: ['Full-Sleeve Blouses'],
    silhouette: 'full-sleeve-blouse',
    pattern: 'brocade',
    bodyColor: '#c7ccd4',
    borderColor: '#8d96a5',
    zariColor: '#e5e7eb',
    price: 4850,
    image: silverFullBlouse,
  },

  // --- Half-Sleeve Blouses (5) ---
  {
    id: 'blue-half-blouse',
    name: 'NOOLAM ROYAL BLUE HALF-SLEEVE BLOUSE',
    category: 'Half-Sleeve Blouses',
    tags: ['Half-Sleeve Blouses'],
    silhouette: 'half-sleeve-blouse',
    pattern: 'temple',
    bodyColor: '#25449c',
    borderColor: '#d4a648',
    zariColor: '#f5d36c',
    price: 4200,
    image: blueHalfBlouse,
  },
  {
    id: 'cream-half-blouse',
    name: 'NOOLAM CREAM TISSUE HALF-SLEEVE BLOUSE',
    category: 'Half-Sleeve Blouses',
    tags: ['Half-Sleeve Blouses'],
    silhouette: 'half-sleeve-blouse',
    pattern: 'brocade',
    bodyColor: '#e4d8c3',
    borderColor: '#b8862d',
    zariColor: '#e6be6a',
    price: 4400,
    image: creamHalfBlouse,
  },
  {
    id: 'light-pink-half-blouse',
    name: 'NOOLAM LIGHT PINK HALF-SLEEVE BLOUSE',
    category: 'Half-Sleeve Blouses',
    tags: ['Half-Sleeve Blouses'],
    silhouette: 'half-sleeve-blouse',
    pattern: 'temple',
    bodyColor: '#eb8ca9',
    borderColor: '#e6be6a',
    zariColor: '#f5d36c',
    price: 4100,
    image: lightPinkHalfBlouse,
  },
  {
    id: 'orange-half-blouse',
    name: 'NOOLAM ORANGE ZARI HALF-SLEEVE BLOUSE',
    category: 'Half-Sleeve Blouses',
    tags: ['Half-Sleeve Blouses'],
    silhouette: 'half-sleeve-blouse',
    pattern: 'brocade',
    bodyColor: '#e36414',
    borderColor: '#d4a648',
    zariColor: '#f5d36c',
    price: 4250,
    image: orangeHalfBlouse,
  },
  {
    id: 'yellow-half-blouse',
    name: 'NOOLAM YELLOW SILK HALF-SLEEVE BLOUSE',
    category: 'Half-Sleeve Blouses',
    tags: ['Half-Sleeve Blouses'],
    silhouette: 'half-sleeve-blouse',
    pattern: 'temple',
    bodyColor: '#e5a912',
    borderColor: '#9e1b24',
    zariColor: '#f5d36c',
    price: 3950,
    image: yellowHalfBlouse,
  },
]
