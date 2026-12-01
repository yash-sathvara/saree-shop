import banarasiHeirloomsImg from '../assets/images/moods/banarasi-heirlooms.jpg'
import bridalClanImg from '../assets/images/moods/bridal-clan.jpg'
import festiveRadianceImg from '../assets/images/moods/festive-radiance.jpg'
import kanchipuramIconsImg from '../assets/images/moods/kanchipuram-icons.jpg'
import weddingEditImg from '../assets/images/moods/wedding-edit.jpg'
import zariSignaturesImg from '../assets/images/moods/zari-signatures.jpg'
import redSareeModel from '../assets/images/red-saree-model.png'

export interface BridalLookItem {
  id: string
  name: string
  weave: string
  price: number
  image: string
  accentColor: string
}

export const BRIDAL_LOOKS: BridalLookItem[] = [
  {
    id: 'bridal-wedding-edit',
    name: 'Kemp Muhurtham Crimson',
    weave: 'Pure Mulberry Kanjivaram · 24K Zari',
    price: 54000,
    image: weddingEditImg,
    accentColor: '#9e1b24',
  },
  {
    id: 'bridal-kanchipuram-icons',
    name: 'Rani Korvai Heritage',
    weave: 'Three-Shuttle Korvai · Temple Pallu',
    price: 46800,
    image: kanchipuramIconsImg,
    accentColor: '#c4185b',
  },
  {
    id: 'bridal-manju-kalyani',
    name: 'Manju Kalyani Pattu',
    weave: 'Bridal Courtyard Weave · Antique Gold',
    price: 58500,
    image: bridalClanImg,
    accentColor: '#145a3a',
  },
  {
    id: 'bridal-bandhej-sangeet',
    name: 'Bandhej Sangeet Silk',
    weave: 'Sangeet Edit · Handwoven Zari',
    price: 48000,
    image: redSareeModel,
    accentColor: '#b81422',
  },
  {
    id: 'bridal-sindoor-vow',
    name: 'Sindoor Pattu Vow',
    weave: 'Marigold & Zari Bridal Drape',
    price: 42500,
    image: festiveRadianceImg,
    accentColor: '#d48817',
  },
  {
    id: 'bridal-zari-signatures',
    name: 'Maragatham Bridal Zari',
    weave: 'Emerald Silk · Rose-Gold Border',
    price: 51200,
    image: zariSignaturesImg,
    accentColor: '#0e432b',
  },
  {
    id: 'bridal-banarasi-heirloom',
    name: 'Kadhua Royal Plum',
    weave: 'Banarasi Brocade · Heirloom Weight',
    price: 62000,
    image: banarasiHeirloomsImg,
    accentColor: '#5c1d6b',
  },
]
