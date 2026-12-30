import { outreach, programs } from './site'
import legacy from './legacy-site-content.json'

export const landingHeroVideos = [
  { kind: 'video', src: '/videos/hero/community-procession.mp4', poster: '/videos/hero/community-procession.webp', alt: 'Students walking together during an outdoor procession' },
  { kind: 'video', src: '/videos/hero/school-applause.mp4', poster: '/videos/hero/school-applause.webp', alt: 'Students applauding during an indoor session' },
  { kind: 'video', src: '/videos/hero/outdoor-assembly.mp4', poster: '/videos/hero/outdoor-assembly.webp', alt: 'Students gathering in rows outdoors' },
  { kind: 'video', src: '/videos/hero/school-session.mp4', poster: '/videos/hero/school-session.webp', alt: 'A presenter speaking to students in a school hall' },
] as const

const photo = {
  obokun: '/images/legacy/landing/obokun.jpg',
  ijebu: '/images/legacy/home-outreach-2.jpg',
  lifeSkills: '/images/legacy/home-outreach-5.jpg',
  community: '/images/legacy/landing/community-event.jpg',
  antenatal: '/images/legacy/landing/antenatal-outreach.jpg',
}

const [experienceYears, experienceLabel] = legacy.about.impact

export const landingImpact = [
  { value: experienceYears, label: experienceLabel },
  { value: '10,000+', label: 'Women reached' },
  { value: '1,000+', label: 'Girls at Obokun boot camp' },
  { value: '20+', label: 'Team members' },
]

const programmePreviews = [
  {
    image: '/images/legacy/home-outreach-3.jpg',
    summary: 'Health education, life skills and mentorship for girls in rural and urban communities.',
  },
  {
    image: '/images/legacy/about-community-2.png',
    summary: 'Antenatal education, screening outreaches and support for access to skilled birth attendants.',
  },
  {
    image: '/images/legacy/home-outreach-1.jpg',
    summary: 'Health education, screening and referrals in markets, community hubs and public spaces.',
  },
  {
    image: photo.obokun,
    summary: 'Radio, outreach and training that bring health information to communities in their own languages.',
  },
]

export const landingProgrammes = programs.map(({ id, title }, index) => ({
  title,
  href: `/programs#${id}`,
  ...programmePreviews[index],
}))

export const landingProjects = [
  {
    title: 'Obokun Girls’ Boot Camp',
    href: '/Project/International-Day-of-the-Girl-Child-Obokun-Girls-Boot-camp',
    image: photo.obokun,
    summary: 'Girls across Obokun Local Government Area took part in health education, mentorship and life skills sessions.',
  },
  {
    title: 'Adolescent Girls Outreach in Ijebu Ijesa Land',
    href: outreach.href,
    image: photo.ijebu,
    summary: outreach.description,
  },
  {
    title: 'Gynix Afrika Bridges Antenatal Care Gap in Oyo',
    href: '/blog/Gynix-Afrika-Bridges-Antenatal-Care-Gap-in-Oyo',
    image: photo.antenatal,
    summary: 'An outreach in Odo-Oba provided antenatal education, screenings, consultations and birthing kits.',
  },
]

export const landingStories = [
  {
    title: 'Hypertension: The Silent Killer of the Young and Old',
    href: '/blog/Hypertension-The-Silent-Killer-of-the-Young-and-Old',
    image: '/images/legacy/landing/hypertension.png',
    date: { iso: '2025-05-20', label: '20 May 2025' },
  },
  {
    title: 'Cryptic Pregnancies: A Myth or Truth?',
    href: '/blog/CRYPTIC-PREGNANCIES-A-MYTH-OR-TRUTH',
    image: '/images/legacy/landing/cryptic-pregnancies.png',
    date: { iso: '2025-05-15', label: '15 May 2025' },
  },
  {
    title: 'Dear Ladies, Leave Your Vagina Alone',
    href: '/blog/Dear-Ladies-Leave-Your-Vagina-Alone',
    image: '/images/legacy/landing/dear-ladies.png',
    date: { iso: '2025-05-02', label: '2 May 2025' },
  },
]

export const landingFieldPhotos = [
  { src: photo.obokun, alt: 'A hall filled with girls at Obokun Girls’ Boot Camp' },
  { src: photo.ijebu, alt: 'The Gynix Afrika team with girls at the Ijebu-Ijesa outreach' },
  { src: photo.lifeSkills, alt: 'Girls clapping during an outdoor life skills session' },
  { src: photo.community, alt: 'Participants at a Gynix Afrika community event' },
]
