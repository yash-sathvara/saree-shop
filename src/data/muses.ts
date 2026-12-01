import banarasiHeirloomsImg from '../assets/images/moods/banarasi-heirlooms.jpg'
import bridalClanImg from '../assets/images/moods/bridal-clan.jpg'
import festiveRadianceImg from '../assets/images/moods/festive-radiance.jpg'
import kanchipuramIconsImg from '../assets/images/moods/kanchipuram-icons.jpg'
import weddingEditImg from '../assets/images/moods/wedding-edit.jpg'
import zariSignaturesImg from '../assets/images/moods/zari-signatures.jpg'
import greenSareeModel from '../assets/images/green-saree-model.png'
import redSareeModel from '../assets/images/red-saree-model.png'
import purpleBanarasiLook from '../assets/images/looks/purple-banarasi.png'
import royalCobaltLook from '../assets/images/looks/royal-cobalt.png'

export interface MuseCardItem {
  id: string
  index: string
  category: string
  title: string
  description: string
  weaveNote: string
  price: number
  image: string
  accentColor: string
}

export const MUSE_CARDS: MuseCardItem[] = [
  {
    id: 'muse-georgette',
    index: '01',
    category: 'PURE GEORGETTE',
    title: 'Crimson Georgette',
    description: 'Fluid crimson drape bordered in fine antique gold zari.',
    weaveNote: 'Hand-dyed pure silk georgette with lightweight temple edging.',
    price: 21500,
    image: weddingEditImg,
    accentColor: '#9e1b24',
  },
  {
    id: 'muse-agni-banarasi',
    index: '02',
    category: 'BANARASI SILK',
    title: 'Agni Banarasi Silk',
    description: 'Deep vermilion brocade alive with hand-woven gold florals.',
    weaveNote: '18-day kadhua brocade weave on pure mulberry warp.',
    price: 32800,
    image: redSareeModel,
    accentColor: '#b81422',
  },
  {
    id: 'muse-mangalgiri',
    index: '03',
    category: 'MANGALGIRI PATTU',
    title: 'Mangalgiri Pattu',
    description: 'Magenta and emerald silk balanced with classic nizam borders.',
    weaveNote: 'Crisp pit-loom cotton-silk blend finished with pure zari.',
    price: 19400,
    image: kanchipuramIconsImg,
    accentColor: '#c4185b',
  },
  {
    id: 'muse-kanchi-pallava',
    index: '04',
    category: 'KANJIVARAM SILK',
    title: 'Kanchi Pallava',
    description: 'Royal plum and chartreuse silk woven with temple korvai.',
    weaveNote: 'Three-shuttle korvai join with silver-core gold zari.',
    price: 28900,
    image: banarasiHeirloomsImg,
    accentColor: '#5c1d6b',
  },
  {
    id: 'muse-mayil-paithani',
    index: '05',
    category: 'PAITHANI SILK',
    title: 'Mayil Paithani',
    description: 'Teal body with a red parrot-woven pallu.',
    weaveNote: 'Tapestry-technique peacock & lotus motifs along the pallu.',
    price: 24900,
    image: bridalClanImg,
    accentColor: '#136b75',
  },
  {
    id: 'muse-kumkum-bridal',
    index: '06',
    category: 'BROCADE SILK',
    title: 'Kumkum Bridal Brocade',
    description: 'Red and gold brocade, full bridal drape.',
    weaveNote: 'Heirloom bridal weight with rich kemp-inspired zari work.',
    price: 52000,
    image: zariSignaturesImg,
    accentColor: '#8b111c',
  },
  {
    id: 'muse-cocoa-chiffon',
    index: '07',
    category: 'PURE CHIFFON',
    title: 'Cocoa Chiffon Drape',
    description: 'Cocoa brown chiffon with a flowing pallu.',
    weaveNote: 'Featherlight silk chiffon with subtle gold zari selvedge.',
    price: 18000,
    image: purpleBanarasiLook,
    accentColor: '#5c3c36',
  },
  {
    id: 'muse-sindoor-paithani',
    index: '08',
    category: 'PAITHANI SILK',
    title: 'Sindoor Paithani',
    description: 'Vermilion with hand-woven lotus motifs.',
    weaveNote: 'Traditional Yeola handloom weave with bright lotus butis.',
    price: 38700,
    image: festiveRadianceImg,
    accentColor: '#d48817',
  },
  {
    id: 'muse-swarna-kanji',
    index: '09',
    category: 'KANJIVARAM SILK',
    title: 'Swarna Kanjivaram',
    description: 'Cobalt & gold zari weave with traditional temple border.',
    weaveNote: 'Pure mulberry silk dyed in deep sapphire and antique gold.',
    price: 26200,
    image: royalCobaltLook,
    accentColor: '#1e38a8',
  },
  {
    id: 'muse-maragatham',
    index: '10',
    category: 'EMERALD SILK',
    title: 'Pattu Maragatham',
    description: 'Forest emerald silk accented with rose-gold zari.',
    weaveNote: 'Hand-finished zari pallu with delicate tassel detailing.',
    price: 29500,
    image: greenSareeModel,
    accentColor: '#145a3a',
  },
]
