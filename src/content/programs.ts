import { asset } from "../lib/assets";

export type Program = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  body: string[];
  projects: string[];
  image: string;
};

export const programs: Program[] = [
  {
    slug: "adolescent-health",
    title: "Adolescent girls’ health",
    kicker: "The girl child sits at the heart of our mission",
    summary:
      "We take health education, life skills, and mentorship to rural and urban communities so girls can rise above limitation and become who they were born to be.",
    body: [
      "The African girl child faces a myriad of challenges confronting her health, wellbeing, and the realisation of her innate potential. At Gynix Afrika, the girl child sits at the very heart of our mission.",
      "We are on a crusade to rural and urban communities alike, seeking to bring as many girls as possible to rise above all limitations, and become the stars they were born to be.",
    ],
    projects: [
      "Gynix Girls’ Clubs",
      "Gynix Girls’ Bootcamps",
      "Gynix Girls on Radio",
      "Gynix Girls’ Tournament",
      "Campus Ambassador Programme",
    ],
    image: asset("gynix-afrika-380-h09wyd.jpg"),
  },
  {
    slug: "maternal-health",
    title: "Maternal health",
    kicker: "Safe motherhood should be the norm, not the exception",
    summary:
      "With 1 in 22 women in Africa at risk of dying from pregnancy and childbirth-related complications, we facilitate programmes that address the major causes of maternal morbidity and mortality.",
    body: [
      "Our strategies include antenatal health education and screening outreaches, facilitating access to skilled birth attendants, and training health workers and allied medical staff.",
      "We screen pregnant women to detect and refer pregnancy-related risks, and we educate women on the physiology of pregnancy and labour so they can make informed decisions about their care.",
    ],
    projects: [
      "Abiye — antenatal education on radio",
      "Abiyamo — antenatal health promotion, education, and screening outreaches",
    ],
    image: asset("preg-gpXT0K.png"),
  },
  {
    slug: "womens-health",
    title: "General women’s health",
    kicker: "Screening, education, and referral",
    summary:
      "Too many women still die from gender-based violence, cancers of the breast, cervix and ovaries, HIV/AIDS, and non-communicable diseases. Ignorance and delayed diagnosis let these conditions go unchecked.",
    body: [
      "Through evidence-based interventions in health education, screening, and an efficient referral system, we are tackling deaths related to these diseases.",
      "We take health promotion into markets, public spaces, and community hubs, meeting women where they already gather.",
    ],
    projects: [
      "Ipate Ilera — women’s health education and screening outreaches",
      "Gynix Women’s Hub",
      "Oja — market raids for health promotion, education, and screening",
      "Wúndíá — women’s health education on radio",
    ],
    image: asset("african-women-fkqT-c.jpeg"),
  },
  {
    slug: "health-education",
    title: "Health education",
    kicker: "Our foremost and grand pillar",
    summary:
      "We believe societal change starts with the transformation of individual minds. Health information must reach women in their own language and locality.",
    body: [
      "Health education is our major strategic approach to combating ignorance and poor health-seeking behaviour among women in Africa.",
      "We use radio, television, outreaches, and The Gynix Girls’ Club to teach health information to all women irrespective of class or age group.",
    ],
    projects: [
      "Radio and television outreaches: Wúndíá, Abiye, Rere Run",
      "Apero — health education outreaches to public spaces and institutions",
      "Health workers’ training programme",
    ],
    image: asset("DSC0290-Wsqy_.jpg"),
  },
];

export const pillars = [
  {
    title: "Health education",
    text: "We use radio programmes, community outreaches, and The Gynix Girls’ Club to teach health information to all women, irrespective of class or age.",
  },
  {
    title: "Disease prevention through screening",
    text: "Mass HPV testing, breast cancer screening, NCD and STI screening, antenatal outreach, and preconception care — with referral for continued management.",
  },
  {
    title: "Facilitating access to care",
    text: "We improve access to expert care through a women’s health app, an antenatal app, and a 24/7 toll-free helpline.",
  },
];
