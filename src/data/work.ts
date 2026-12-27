// Work, products and clients.
import type { ImageMetadata } from 'astro'
import alvesta from '../assets/cases/alvesta-living.jpg'
import atlas from '../assets/cases/atlas-land.jpg'
import hypeling from '../assets/cases/hypeling.jpg'
import numa from '../assets/cases/numa.jpg'
import soren from '../assets/cases/soren.jpg'
import vonder from '../assets/cases/vonder.jpg'
import airfranceLogo from '../assets/clients/airfrance.webp'
import blumarblLogo from '../assets/clients/blumarbl.svg'
import breathelabsLogo from '../assets/clients/breathelabs.svg'
import carepathLogo from '../assets/clients/carepath.svg'
import heattransformersLogo from '../assets/clients/heattransformers.webp'
import indiviLogo from '../assets/clients/indivi.svg'
import klmLogo from '../assets/clients/klm.svg'
import lrcGroupLogo from '../assets/clients/lrc-group.svg'
import mjHudsonLogo from '../assets/clients/mj-hudson.svg'
import netmakerLogo from '../assets/clients/netmaker.svg'
import nexLogo from '../assets/clients/nex.webp'
import nsLogo from '../assets/clients/ns.svg'
import ontoLogo from '../assets/clients/onto.webp'
import puurspanjeLogo from '../assets/clients/puurspanje.webp'
import pwcLogo from '../assets/clients/pwc.svg'
import transdevLogo from '../assets/clients/transdev.webp'
import vonderLogo from '../assets/clients/vonder.svg'
import workspace365Logo from '../assets/clients/workspace-365.svg'

// Shown with an image on the homepage, in this order. Each has a page at
// /work/<slug>; its images are in src/assets/cases/<slug>, listed here with a
// description of what they show.
interface Work {
  name: string
  slug: string
  headline: string
  text: string[]
  services: string[]
  site?: string
  image: ImageMetadata
  shots: [file: string, alt: string][]
}

export const selectedWork: Work[] = [
  {
    name: 'Vonder',
    slug: 'vonder',
    headline: 'One brand for homes in many cities',
    text: [
      'Vonder runs flexible, community-led homes in Europe, the Middle East and the United States.',
      "After years of working together, we renewed the brand and designed what's behind it: the app, dashboards for tenants and investors, and a base for the web app that their own team keeps building on.",
    ],
    services: ['Brand Strategy', 'Brand Identity', 'Product Design'],
    site: 'https://vondereurope.com',
    image: vonder,
    shots: [
      ['app', 'The Vonder app with an upcoming payment and an invoice'],
      ['website', 'The Vonder website showing a building in Shoreditch'],
      ['facade', 'A Vonder campaign wrapped around the corner of a building'],
      ['wall', 'A long Vonder poster wall under a bridge'],
    ],
  },
  {
    name: 'Hypeling',
    slug: 'hypeling',
    headline: 'From brief to feed',
    text: [
      'One of my own companies: brands post a brief, creators answer with an idea and a price.',
      'Warm cream, deep ink and a bright purple hold it together, from the platform to posters. The official launch is planned for Q1 2027, so the campaigns shown are examples.',
    ],
    services: ['Brand Identity', 'Web Design', 'Product Design'],
    site: 'https://www.hypeling.com',
    image: hypeling,
    shots: [
      ['website', 'The Hypeling homepage with a list of pitches from creators'],
      ['poster', 'A Hypeling poster with a creator in a station'],
      ['campaign', 'The form for a new campaign on Hypeling'],
      ['creators', 'The phone view where creators find deals'],
    ],
  },
  {
    name: 'Numa',
    slug: 'numa',
    headline: 'Trial data you can read at a glance',
    text: [
      'Numa collects and analyzes movement data for clinical trials that run from home.',
      'We put order in the numbers and gave it a calm, editorial look, far from the usual medical software.',
    ],
    services: ['Brand Identity', 'Product Design', 'Development'],
    site: 'https://numahealth.framer.ai',
    image: numa,
    shots: [
      ['portrait', 'A close portrait with yellow tracking dots and the line Making health measurable'],
      ['colours', 'The Numa palette: violet, celadon, mint and lime'],
      ['charts', 'Three example charts in the Numa style'],
    ],
  },
  {
    name: 'Alvesta Living',
    slug: 'alvesta-living',
    headline: 'Country homes, without the rush',
    text: [
      'A small agency for country homes and private estates that wanted to feel like an advisor, not a feed of listings.',
      'Clay, saddle brown and ivory, large photography and plenty of space give every estate its own story.',
    ],
    services: ['Brand Identity', 'Product Design', 'Development'],
    image: alvesta,
    shots: [
      ['website', 'The Alvesta Living website with the headline Calm & Character'],
      ['monogram', 'The Alvesta Living monogram in brown on ivory'],
      ['colours', 'The Alvesta Living palette: clay, saddle brown, yellow and off-white'],
      ['cards', 'Four overlapping cards in the Alvesta Living style'],
    ],
  },
  {
    name: 'Atlas.land',
    slug: 'atlas-land',
    headline: 'House hunting that starts with you',
    text: [
      'Atlas.land asks what matters to you before it shows you a home. AI then picks a few and explains why.',
      'I designed the brand and the product around a conversation next to a map, in calm colours from nature.',
    ],
    services: ['Brand Identity', 'Product Design', 'AI'],
    image: atlas,
    shots: [
      ['map', 'Atlas.land with a conversation next to a map of Barcelona'],
      ['start', 'The Atlas.land start screen with one question field'],
      ['chat', 'Suggested homes inside a conversation'],
      ['social', 'Two Atlas.land social posts'],
    ],
  },
  {
    name: 'Soren',
    slug: 'soren',
    headline: 'Mediterranean light as a brand',
    text: [
      'A concept identity for a developer of homes by the sea.',
      'Courtyards and paths became soft shapes in coastal blue, warm neutrals and lavender. Premium, without the usual dark palette.',
    ],
    services: ['Branding', 'Brand Identity', 'Brand Guidelines'],
    image: soren,
    shots: [
      ['billboard', 'A Soren billboard along a street'],
      ['colours', 'The Soren palette: blue, beige, lavender and white'],
      ['social', 'A Soren social post for newly launched homes'],
      ['cards', 'A stack of Soren cards with rounded shapes'],
    ],
  },
]

// The rest, as a compact list.
export const moreWork = [
  { name: 'Andalucia Real Estate', services: 'Strategy, Brand, Web, Automation' },
  { name: 'Atelier', services: 'Brand Identity, Product Design' },
  { name: 'Bloop', services: 'Brand Identity, Product Design, UI Design' },
  { name: 'HeatTransformers', services: 'Branding, Product Design, Development' },
  { name: 'Kumo', services: 'Strategy, Branding, Development, AI' },
  { name: 'Moca', services: 'UI Design, Brand Identity, Research' },
  { name: 'MOF', services: 'Branding, Brand Guidelines' },
  { name: 'Nestseekers', services: 'Branding, Product Design' },
  { name: 'NEX', services: 'Brand Strategy, Web Design, Development' },
  { name: 'Real Estate Empire Group', services: 'Brand Identity, Web Design, Marketing Design' },
  { name: 'Studio Moss', services: 'Design System, Branding, Product Design' },
  { name: 'VonderX', services: 'Branding, UI Design, Development' },
  { name: 'Werky', services: 'Product Design, Development, Research' },
  { name: 'WeWo', services: 'Branding, Brand Identity' },
]

// Things I'm building myself.
export const ventures = [
  { name: 'Teqqed', domain: 'teqqed.com', url: 'https://www.teqqed.com', line: 'My studio for strategy, design, engineering and AI. Since 2015.' },
  { name: 'Hypeling', domain: 'hypeling.com', url: 'https://www.hypeling.com', line: 'A UGC platform where creators film, post, edit and clip for brands.' },
  { name: 'Elitice', domain: 'elitice.com', url: 'https://www.elitice.com', line: 'Skills, tools and a member chat for people who sell homes, cars and luxury.' },
  { name: 'MXXRS', domain: 'mxxrs.com', url: 'https://mxxrs.com', line: 'Apparel and drinks for people who train like athletes and work like founders.' },
  { name: 'Schematic', domain: 'schematic.org', url: 'https://www.schematic.org', line: 'A visual platform for mapping businesses, products and complex systems.' },
  { name: 'Localtalent.now', domain: 'localtalent.now', url: 'https://www.localtalent.now', line: 'Making skilled people easier to find close to home.' },
  { name: 'Fryslân.club', domain: 'fryslan.club', url: 'https://fryslan.club', line: 'Putting Frisian companies, organizations and initiatives on the map.' },
  { name: 'Killerhabits', domain: 'killerhabits.app', url: 'https://killerhabits.app', line: 'A habit tracker for building routines, quitting bad patterns and sharing progress.' },
  { name: 'Chatsy', domain: 'chatsy.org', url: 'https://www.chatsy.org', line: 'AI chatbots that answer from your own content, around the clock.' },
]

// Clients, shown in the strip and under Worked with.
export const clients = [
  'Air France',
  'KLM',
  'PwC',
  'NS',
  'Transdev',
  'MJ Hudson',
  'LRC Group',
  'NEX',
  'Blu Marbl Consulting',
  'HeatTransformers',
  'Vonder',
  'Carepath',
  'Breathelabs',
  'Onto',
  'Indivi',
  'Netmaker',
  'Workspace 365',
  'Puurspanje',
]

// The ticker on the homepage. Each logo is drawn in the text colour, so only its shape counts.
// Heights are in pixels, set by eye so the logos look equally large.
export const clientLogos = [
  { name: 'Air France', logo: airfranceLogo, height: 14 },
  { name: 'KLM', logo: klmLogo, height: 36 },
  { name: 'PwC', logo: pwcLogo, height: 34 },
  { name: 'NS', logo: nsLogo, height: 28 },
  { name: 'Transdev', logo: transdevLogo, height: 30 },
  { name: 'MJ Hudson', logo: mjHudsonLogo, height: 27 },
  { name: 'LRC Group', logo: lrcGroupLogo, height: 36 },
  { name: 'NEX', logo: nexLogo, height: 28 },
  { name: 'Blu Marbl Consulting', logo: blumarblLogo, height: 29 },
  { name: 'HeatTransformers', logo: heattransformersLogo, height: 27 },
  { name: 'Vonder', logo: vonderLogo, height: 17 },
  { name: 'Carepath', logo: carepathLogo, height: 29 },
  { name: 'Breathelabs', logo: breathelabsLogo, height: 22 },
  { name: 'Onto', logo: ontoLogo, height: 24 },
  { name: 'Indivi', logo: indiviLogo, height: 28 },
  { name: 'Netmaker', logo: netmakerLogo, height: 29 },
  { name: 'Workspace 365', logo: workspace365Logo, height: 20 },
  { name: 'Puurspanje', logo: puurspanjeLogo, height: 22 },
]

export const email = 'tim@teqqed.com'
