import burntPinkSaree from '../assets/images/rail/burnt-pink-saree.png'
import darkPurpleSaree from '../assets/images/rail/dark-purple-saree.png'
import deepPurpleSaree from '../assets/images/rail/deep-purple-saree.png'
import emeraldIvorySaree from '../assets/images/rail/emerald-green-ivory-embroidered-half-saree-langa.png'
import halloweenOrangeSaree from '../assets/images/rail/halloween-orange-saree.png'
import magentaSaree from '../assets/images/rail/magenta-saree.png'
import redIvorySaree from '../assets/images/rail/red-ivory-half-saree-langa.png'
import royalBlueGoldSaree from '../assets/images/rail/royal-blue-gold-bridal-half-saree-langa.png'
import rustOrangeSaree from '../assets/images/rail/rust-orange-saree.png'
import tealGoldSaree from '../assets/images/rail/teal-gold-half-saree-langa.png'

export interface ThreeSilkSwatch {
  id: string
  name: string
  origin: string
  price: number
  image: string
  swatchBackground: string
  strandPrimary: string
  strandSecondary: string
  strandHighlight: string
}

export const THREE_SILK_SWATCHES: ThreeSilkSwatch[] = [
  {
    id: 'koorai-madras-checks',
    name: 'Koorai Madras Checks',
    origin: 'Kanchipuram',
    price: 20000,
    image: rustOrangeSaree,
    swatchBackground:
      'linear-gradient(135deg, #e7b53b 0%, #c83b2b 52%, #1d4e89 100%)',
    strandPrimary: '#d49a2a',
    strandSecondary: '#9e1b24',
    strandHighlight: '#f4d37a',
  },
  {
    id: 'monsoon-indigo-korvai',
    name: 'Monsoon Indigo Korvai',
    origin: 'Kanchipuram',
    price: 23500,
    image: royalBlueGoldSaree,
    swatchBackground:
      'linear-gradient(135deg, #102a68 0%, #1d4ed8 46%, #e2b842 78%, #172554 100%)',
    strandPrimary: '#1d4ed8',
    strandSecondary: '#0f1f4c',
    strandHighlight: '#e8c45e',
  },
  {
    id: 'muga-ivory-buta',
    name: 'Muga Ivory Buta',
    origin: 'Sualkuchi',
    price: 21500,
    image: redIvorySaree,
    swatchBackground:
      'linear-gradient(145deg, #f3e8d2 0%, #d9be94 54%, #9c6b3b 100%)',
    strandPrimary: '#dfd0b8',
    strandSecondary: '#9e6d3b',
    strandHighlight: '#fff6e6',
  },
  {
    id: 'temple-gold-brocade',
    name: 'Temple Gold Brocade',
    origin: 'Arni',
    price: 26800,
    image: halloweenOrangeSaree,
    swatchBackground:
      'linear-gradient(135deg, #f2d06b 0%, #c68e28 50%, #6e4512 100%)',
    strandPrimary: '#c68e28',
    strandSecondary: '#5a360d',
    strandHighlight: '#ffe596',
  },
  {
    id: 'rani-pink-temple-border',
    name: 'Rani Pink Temple Border',
    origin: 'Madurai',
    price: 29400,
    image: magentaSaree,
    swatchBackground:
      'linear-gradient(135deg, #e11d74 0%, #9b1b5e 52%, #e88b2e 82%, #741242 100%)',
    strandPrimary: '#d91b72',
    strandSecondary: '#730f3d',
    strandHighlight: '#ff8cc2',
  },
  {
    id: 'marigold-haldi-pattu',
    name: 'Marigold Haldi Pattu',
    origin: 'Kanchipuram',
    price: 22400,
    image: burntPinkSaree,
    swatchBackground:
      'linear-gradient(135deg, #f5c332 0%, #d4941a 52%, #8a5610 100%)',
    strandPrimary: '#eab308',
    strandSecondary: '#854d0e',
    strandHighlight: '#fef08a',
  },
  {
    id: 'kundan-saffron-weave',
    name: 'Kundan Saffron Weave',
    origin: 'Varanasi',
    price: 24900,
    image: emeraldIvorySaree,
    swatchBackground:
      'linear-gradient(160deg, #facc15 0%, #f43f5e 48%, #b91c1c 100%)',
    strandPrimary: '#e11d48',
    strandSecondary: '#991b1b',
    strandHighlight: '#fde047',
  },
  {
    id: 'emerald-korvai-border',
    name: 'Emerald Korvai Border',
    origin: 'Kumbakonam',
    price: 25600,
    image: tealGoldSaree,
    swatchBackground:
      'linear-gradient(135deg, #16a34a 0%, #14532d 55%, #d4a438 85%, #0f3f22 100%)',
    strandPrimary: '#15803d',
    strandSecondary: '#0d3b1e',
    strandHighlight: '#e7c15a',
  },
  {
    id: 'banarasi-plum-kadwa',
    name: 'Banarasi Plum Kadwa',
    origin: 'Varanasi',
    price: 27900,
    image: darkPurpleSaree,
    swatchBackground:
      'linear-gradient(135deg, #6d28d9 0%, #4c1d95 50%, #e11d48 82%, #2e1065 100%)',
    strandPrimary: '#6d28d9',
    strandSecondary: '#2e1065',
    strandHighlight: '#f472b6',
  },
  {
    id: 'meenakari-teal-silver',
    name: 'Meenakari Teal Silver',
    origin: 'Pochampally',
    price: 24200,
    image: deepPurpleSaree,
    swatchBackground:
      'linear-gradient(135deg, #0d9488 0%, #115e59 50%, #cbd5e1 85%, #0f172a 100%)',
    strandPrimary: '#0f766e',
    strandSecondary: '#134e4a',
    strandHighlight: '#e2e8f0',
  },
]
