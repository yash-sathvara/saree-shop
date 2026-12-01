import videoHero from '../assets/videos/section_videos/1-hero-section.mp4'
import videoModel from '../assets/videos/section_videos/2-model-section.mp4'
import videoLook from '../assets/videos/section_videos/3-select-saree-section.mp4'
import videoSilk from '../assets/videos/section_videos/4-select-saree-with-card-section.mp4'
import videoRail from '../assets/videos/section_videos/5-all-cloths-with-engal-section.mp4'
import videoDrape from '../assets/videos/section_videos/6-card-video-section.mp4'
import banarasiHeirloomsImg from '../assets/images/moods/banarasi-heirlooms.jpg'
import bridalClanImg from '../assets/images/moods/bridal-clan.jpg'
import festiveRadianceImg from '../assets/images/moods/festive-radiance.jpg'
import kanchipuramIconsImg from '../assets/images/moods/kanchipuram-icons.jpg'
import weddingEditImg from '../assets/images/moods/wedding-edit.jpg'
import zariSignaturesImg from '../assets/images/moods/zari-signatures.jpg'

export interface ReelStoryItem {
  id: string
  reelCode: string
  duration: string
  title: string
  subtitle: string
  category: string
  description: string
  price: number
  glowColor: string
  video: string
  poster: string
  noteFreq: number
}

export const REEL_STORIES: ReelStoryItem[] = [
  {
    id: 'pachai-pattu',
    reelCode: 'REEL 05',
    duration: '0:24',
    title: 'Pachai Pattu',
    subtitle: 'The temple courtyard',
    category: 'KANJIVARAM',
    description:
      'Emerald and antique zari woven for quiet temple mornings.',
    price: 28900,
    glowColor: 'rgba(20, 90, 58, 0.55)',
    video: videoRail,
    poster: bridalClanImg,
    noteFreq: 261.63,
  },
  {
    id: 'galli-sindoor',
    reelCode: 'REEL 04',
    duration: '0:28',
    title: 'Galli Sindoor',
    subtitle: 'Old-city dusk',
    category: 'GEORGETTE SILK',
    description:
      'Sunkissed marigold and sindoor borders woven for celebratory evenings.',
    price: 15499,
    glowColor: 'rgba(212, 102, 22, 0.52)',
    video: videoSilk,
    poster: festiveRadianceImg,
    noteFreq: 293.66,
  },
  {
    id: 'ponni-kanjivaram',
    reelCode: 'REEL 01',
    duration: '0:16',
    title: 'Ponni Kanjivaram',
    subtitle: 'Lamp room, Kanchipuram',
    category: 'TISSUE KANJIVARAM',
    description:
      'Vibrant magenta body paired with emerald korvai borders and pure zari.',
    price: 22900,
    glowColor: 'rgba(196, 24, 91, 0.52)',
    video: videoLook,
    poster: kanchipuramIconsImg,
    noteFreq: 329.63,
  },
  {
    id: 'marina-morning',
    reelCode: 'REEL 02',
    duration: '0:21',
    title: 'Marina Morning',
    subtitle: 'Mylapore to the sea',
    category: 'HAND-BLOCK COTTON',
    description:
      'A temple-street print that walks from flower market to shoreline.',
    price: 9800,
    glowColor: 'rgba(138, 114, 48, 0.55)',
    video: videoDrape,
    poster: zariSignaturesImg,
    noteFreq: 349.23,
  },
  {
    id: 'kaali-banarasi',
    reelCode: 'REEL 03',
    duration: '0:27',
    title: 'Kaali Banarasi',
    subtitle: 'Moonlit Varanasi ghat',
    category: 'BANARASI SATIN',
    description:
      'Deep plum and obsidian silk illuminated by fine kadhua gold florals.',
    price: 24500,
    glowColor: 'rgba(92, 29, 107, 0.58)',
    video: videoHero,
    poster: banarasiHeirloomsImg,
    noteFreq: 392.0,
  },
  {
    id: 'pichai-palla',
    reelCode: 'REEL 06',
    duration: '0:19',
    title: 'Pichai Palla',
    subtitle: 'Lotus temple weave',
    category: 'TEMPLE ZARI',
    description:
      'Hand-dyed crimson silk accented with antique gold temple motifs.',
    price: 16400,
    glowColor: 'rgba(158, 27, 36, 0.55)',
    video: videoModel,
    poster: weddingEditImg,
    noteFreq: 440.0,
  },
  {
    id: 'kaveri-zari',
    reelCode: 'REEL 07',
    duration: '0:23',
    title: 'Kaveri Zari',
    subtitle: 'Riverbank bridal loom',
    category: 'BRIDAL ZARI',
    description:
      'Pure zari border woven along deep crimson and antique gold silk.',
    price: 31200,
    glowColor: 'rgba(184, 20, 34, 0.55)',
    video: videoDrape,
    poster: weddingEditImg,
    noteFreq: 493.88,
  },
  {
    id: 'madurai-sungudi',
    reelCode: 'REEL 08',
    duration: '0:20',
    title: 'Madurai Sungudi',
    subtitle: 'Temple town tie-dye',
    category: 'COTTON SILK',
    description:
      'Sunlit marigold dots paired with contrasting temple zari borders.',
    price: 14800,
    glowColor: 'rgba(212, 136, 23, 0.52)',
    video: videoSilk,
    poster: festiveRadianceImg,
    noteFreq: 523.25,
  },
  {
    id: 'chevai-korvai',
    reelCode: 'REEL 09',
    duration: '0:25',
    title: 'Chevai Korvai',
    subtitle: 'Three-shuttle heritage',
    category: 'KANJIVARAM',
    description:
      'Rich jewel-toned korvai body finished with pure silver-core zari.',
    price: 27600,
    glowColor: 'rgba(196, 24, 91, 0.52)',
    video: videoLook,
    poster: kanchipuramIconsImg,
    noteFreq: 587.33,
  },
]
