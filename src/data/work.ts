// Work shown on the homepage. Cases come from teqqed.com/work; only the name,
// a one-liner and services are shown, with a link to the case itself.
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

// Shown with an image, in this order.
export const selectedWork = [
  {
    name: 'Vonder',
    url: 'https://www.teqqed.com/work/vonder',
    headline: 'Scaling a global living brand',
    line: 'A long-term brand and product partnership across Europe, the Middle East and the United States.',
    services: ['Brand Strategy', 'Brand Identity', 'Product Design'],
    image: vonder,
  },
  {
    name: 'Hypeling',
    url: 'https://www.teqqed.com/work/hypeling',
    headline: 'Good brands. Great creators. Better content.',
    line: 'A brand and digital experience bringing brands and creators together.',
    services: ['Brand Identity', 'Web Design', 'Product Design'],
    image: hypeling,
  },
  {
    name: 'Numa',
    url: 'https://www.teqqed.com/work/numa',
    headline: 'Clinical data you can trust',
    line: 'An editorial platform for decentralized clinical trials, built on dense biomarker data.',
    services: ['Brand Identity', 'Product Design', 'Development'],
    image: numa,
  },
  {
    name: 'Alvesta Living',
    url: 'https://www.teqqed.com/work/alvesta-living',
    headline: 'Country estates, presented with care',
    line: 'Digital identity and a bespoke web experience for a luxury country estate brokerage.',
    services: ['Brand Identity', 'Product Design', 'Development'],
    image: alvesta,
  },
  {
    name: 'Atlas.land',
    url: 'https://www.teqqed.com/work/atlas-land',
    headline: 'Beyond the listing',
    line: 'An AI-powered real estate platform that helps buyers understand what truly matters.',
    services: ['Brand Identity', 'Product Design', 'AI'],
    image: atlas,
  },
  {
    name: 'Soren',
    url: 'https://www.teqqed.com/work/soren',
    headline: 'Mediterranean architecture as an identity',
    line: 'A contemporary real estate identity, from logo to guidelines.',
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
