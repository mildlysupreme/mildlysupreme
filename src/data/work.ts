// Work shown on the homepage. Cases come from teqqed.com/work; only the name,
// a headline and services are shown, with a link to the case itself.
import alvesta from '../assets/cases/alvesta-living.jpg'
import atlas from '../assets/cases/atlas-land.jpg'
import hypeling from '../assets/cases/hypeling.jpg'
import numa from '../assets/cases/numa.jpg'
import soren from '../assets/cases/soren.jpg'
import vonder from '../assets/cases/vonder.jpg'

// Shown with an image, in this order.
export const selectedWork = [
  {
    name: 'Vonder',
    url: 'https://www.teqqed.com/work/vonder',
    headline: 'Scaling a global living brand',
    services: ['Brand Strategy', 'Brand Identity', 'Product Design'],
    image: vonder,
  },
  {
    name: 'Hypeling',
    url: 'https://www.teqqed.com/work/hypeling',
    headline: 'Good brands. Great creators. Better content.',
    services: ['Brand Identity', 'Web Design', 'Product Design'],
    image: hypeling,
  },
  {
    name: 'Numa',
    url: 'https://www.teqqed.com/work/numa',
    headline: 'Clinical data you can trust',
    services: ['Brand Identity', 'Product Design', 'Development'],
    image: numa,
  },
  {
    name: 'Alvesta Living',
    url: 'https://www.teqqed.com/work/alvesta-living',
    headline: 'Country estates, presented with care',
    services: ['Brand Identity', 'Product Design', 'Development'],
    image: alvesta,
  },
  {
    name: 'Atlas.land',
    url: 'https://www.teqqed.com/work/atlas-land',
    headline: 'Beyond the listing',
    services: ['Brand Identity', 'Product Design', 'AI'],
    image: atlas,
  },
  {
    name: 'Soren',
    url: 'https://www.teqqed.com/work/soren',
    headline: 'Mediterranean architecture as an identity',
    services: ['Branding', 'Brand Identity', 'Brand Guidelines'],
    image: soren,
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

export const email = 'tim@teqqed.com'
