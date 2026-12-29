import legacy from './legacy-site-content.json'

export const siteName = 'Gynix Afrika'
export const siteDescription = legacy.home.hero.description
export const navigation = [
  { href: '/about', label: 'About' },
  { href: '/programs', label: 'Programs' },
  { href: '/blog', label: 'Blog' },
  { href: '/support', label: 'Support' },
] as const

export const outreach = {
  href: '/Project/Adolescent-Girls-Outreach-in-Ijebu-Ijesa-Land',
  title: 'Adolescent girls’ outreach in Ijebu-Ijesa',
  description: 'In Osun State, girls came together for conversations about health, confidence and the futures they want to build.',
  date: '2023-10-25',
}

const programDetails = [
  {
    id: 'adolescent-health',
    projects: ['Gynix Girls’ Clubs', 'Gynix Girls’ Bootcamps', 'Gynix Girls on Radio', 'Gynix Girls’ Tournament'],
    link: { href: outreach.href, label: 'Read about the Ijebu-Ijesa outreach' },
  },
  {
    id: 'maternal-health',
    projects: ['Abiye (Antenatal education on radio)', 'Abiyamo (Antenatal health promotion, education and screening outreaches)'],
    link: { href: '/blog/Gynix-Afrika-Bridges-Antenatal-Care-Gap-in-Oyo', label: 'Read about the antenatal outreach in Oyo' },
  },
  {
    id: 'womens-health',
    projects: ['Ipate Ilera (Women’s health education and screening outreaches)', 'Gynix Women’s Hub', 'Oja (Market outreach for health promotion, education and screening)', 'Wundia (Women’s health education on radio)'],
    link: { href: '/wundia', label: 'Read about Wundia' },
  },
  {
    id: 'health-education',
    projects: ['Radio and television health education outreaches: Wundia, Abiye, Rere run', 'Apero (Health education outreaches to public spaces and institutions)', 'Health workers’ Training program'],
    link: { href: '/wundia', label: 'Explore Wundia' },
  },
]

export const programs = programDetails.map((program, index) => ({
  ...program,
  title: legacy.programs.copy[index * 2],
  description: legacy.programs.copy[index * 2 + 1].replace(/ (?:Our Projects include:|We have among others the following projects:)$/i, ''),
  image: legacy.programs.images[index],
}))

export const questions = [
  { question: 'What is Gynix Afrika', answer: 'Gynix Afrika is an African women health organisation, empowering African women through adequate health education and support.' },
  { question: 'What does Gynix Afrika do?', answer: 'Gynix Afrika organises trainings and campaigns for adolescent girls, pregnant women, aged women, etc. Also, Gynix Afrika runs an indigenous radio show where health related topics are discussed in local languages.' },
  { question: 'How can I contact Gynix Afrika', answer: 'Find our email and phone number on the Support page.', link: '/support#contact' },
  { question: 'How can I support Gynix Afrika', answer: 'You can support Gynix Afrika by joining our pool of volunteers or sending us a donation.', link: '/support' },
] as const

export function approvedLink(value: string | undefined) {
  if (!value) return undefined
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url.href : undefined
  } catch {
    return undefined
  }
}
