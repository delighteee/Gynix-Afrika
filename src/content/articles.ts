import { asset } from "../lib/assets";

export type Article = {
  slug: string;
  title: string;
  date: string;
  authors: string;
  type: "story" | "article" | "interview";
  image: string;
  excerpt: string;
  body: string[];
};

export const articles: Article[] = [
  {
    slug: "obokun-girls-boot-camp",
    title: "Empowering the next generation: Obokun Girls’ Boot Camp",
    date: "11 October 2024",
    authors: "Agnes Isoje, Tolulope Oyewumi",
    type: "story",
    image: asset("DSC0290-Wsqy_.jpg"),
    excerpt:
      "In honour of the International Day of the Girl Child, Gynix Afrika reached over 1,000 girls across Obokun LGA with health education, life skills, and mentorship.",
    body: [
      "On Friday, 11 October 2024 — in honour of the International Day of the Girl Child — Gynix Afrika organised the Obokun Girls’ Boot Camp, an impactful outreach aimed at educating and empowering over 1,000 young girls across Obokun Local Government Area.",
      "The event addressed essential topics on sexual and reproductive health, social well-being, and personal growth, equipping participants with critical knowledge and life skills.",
      "Registration welcomed over 1,030 participants, followed by a pretest on sexual and reproductive health, social awareness, and entrepreneurship. Fitness coach Kofo Salawu led aerobics and a conversation on physical health. CEO Dr Godwin Oyewumi welcomed the girls, and Obokun Local Government representatives offered their support.",
      "Dr Goodness Adeosun delivered a keynote on resilience, education, and courage. Games, prizes, and a panel with Tolulope Oyewumi, Toriola Kofo, and Dr Adeosun made space for questions on self-esteem, relationships, career, skills, and talents.",
    ],
  },
  {
    slug: "ijebu-ijesa-outreach",
    title: "Adolescent girls outreach in Ijebu-Ijesa land",
    date: "25 October 2023",
    authors: "Josephine Sesugh",
    type: "story",
    image: asset("gynix-afrika-406-zAqh06.JPEG"),
    excerpt:
      "“Unafraid: Own it, Live it” oriented nearly 100 adolescent girls in Ijebu-Ijesa on health, wellbeing, and personal development.",
    body: [
      "Gynix Afrika implemented an adolescent health outreach titled “Unafraid: Own it, Live it” in Ijebu-Ijesa, Oriade LGA, Osun State. About 100 participants attended, 82.7% aged 11–18.",
      "Ms Adesola Akanni, Director of Operations, encouraged the girls to set SMART goals, hold values of integrity and excellence, choose the right company, and take charge of their lives.",
      "Sessions covered menstruation and menstrual hygiene, physical and mental health, sexual health including teenage pregnancy and STDs, career choice, leadership, and emotional intelligence.",
      "The panel ‘My Life, My Path’ featured accomplished women across medicine, engineering, design, events, and fitness — modelling a future not limited by environment, background, or fear.",
    ],
  },
  {
    slug: "antenatal-care-gap-oyo",
    title: "Gynix Afrika bridges antenatal care gap in Oyo",
    date: "10 June 2024",
    authors: "Josephine Sesugh",
    type: "story",
    image: asset("motherandchild1-muS0e.jpeg"),
    excerpt:
      "A comprehensive outreach reached 200 pregnant women in Odo-Oba, Oyo State — including education, screenings, consultations, and birthing kits.",
    body: [
      "Gynix Afrika implemented a comprehensive health outreach to 200 pregnant women in Odo-Oba, Oyo State. A significant portion had not accessed antenatal care services, a finding confirmed by a survey during the event.",
      "The initiative aimed to bridge the gap in antenatal care by providing education, screenings, consultations, and birthing kits. At Primary Health Centre Odo Oba, Mrs Olanrewaju, a seasoned nurse and midwife, guided expectant mothers through nutrition, exercise, signs and stages of labour, and postnatal care.",
      "Healthcare services included consultations, vital checks, and laboratory tests to detect pregnancy-related risks. Birthing kits were distributed in collaboration with Safer Hands Initiative.",
      "Mrs Moromoke Ajayi, pregnant with twins and previously without antenatal care, went into labour during the outreach. Despite complications, the Gynix Afrika team and PHC providers resuscitated the affected twin and arranged expert care at a nearby teaching hospital. Mother and babies received commendable attention.",
      "Dr Godwin Oyewumi thanked the Primary Health Care Board and the community, noting that the outreach underscored the organisation’s commitment to making meaningful differences in the lives of women.",
    ],
  },
  {
    slug: "transforming-maternal-health",
    title: "Gynix Afrika: transforming maternal health in Nigeria",
    date: "2024",
    authors: "Agnes Isoje",
    type: "article",
    image: asset("preg-gpXT0K.png"),
    excerpt:
      "Nigeria’s maternal mortality remains among the world’s highest. Gynix Afrika works through education, screening, and partnerships to change that.",
    body: [
      "Maternal health refers to women’s health during pregnancy, childbirth, and the postnatal period. According to 2020 statistics, the maternal mortality rate in the African Region was 531 deaths per 100,000 live births. Nigeria recorded 1,047 deaths per 100,000 live births.",
      "Common causes include haemorrhage, long distances to health facilities, lack of transport from rural areas, delayed decisions to seek care, insufficient skilled health workers, and inadequate equipment.",
      "Gynix Afrika promotes better access to quality antenatal care, screens pregnant women to detect and refer complications, and educates women about the physiology of pregnancy and labour — dispelling myths while empowering them with knowledge about their bodies.",
    ],
  },
  {
    slug: "hypertension-silent-killer",
    title: "Hypertension: the silent killer of the young and old",
    date: "20 May 2025",
    authors: "Gynix Afrika",
    type: "article",
    image: asset("blog95-abfHx.png"),
    excerpt:
      "A 30-year-old man treated a headache with paracetamol. Two hours later, a clinic visit revealed hypertension — a condition that does not wait for old age.",
    body: [
      "It was a regular Saturday morning when 30-year-old Mr Ejiro, a bachelor with a taste for cigarettes and weekend drinks, began feeling off. A throbbing headache, fatigue, and dizziness sent him reaching for paracetamol. Two hours later, a clinic visit revealed hypertension.",
      "Often called the “silent killer,” hypertension is persistently high blood pressure — typically 135/85 mmHg or higher. Many people are unaware they have it until it has damaged the heart, kidneys, or brain. The WHO estimates over 1.28 billion adults live with hypertension, and nearly half do not know it.",
      "Hypertension can be primary, secondary, or white-coat. Risk factors include age, family history, and African ancestry, as well as inactivity, poor diet, alcohol, smoking, high salt intake, and unmanaged stress.",
      "Symptoms may include persistent headaches, shortness of breath, nosebleeds, or dizziness. Uncontrolled hypertension can lead to heart attacks, strokes, kidney failure, cognitive decline, and vision loss.",
      "The good news: it can be managed. Lifestyle changes, home monitoring, and prescribed medicines such as ACE inhibitors or beta blockers go a long way. Hypertension is not a spiritual attack, nor a problem only for the elderly.",
    ],
  },
  {
    slug: "cryptic-pregnancies",
    title: "Cryptic pregnancies: a myth or truth?",
    date: "15 May 2025",
    authors: "Gynix Afrika",
    type: "article",
    image: asset("CRYPTICPREG-1PMXI.png"),
    excerpt:
      "About 1 in 475 women are 20 weeks pregnant before realising it. Cryptic pregnancy is real — and it carries serious risks.",
    body: [
      "Available studies estimate that 1 in 475 women are 20 weeks into pregnancy before realising it. 1 in 2,500 women go all the way to delivery before realising they are having a baby.",
      "Signs may be misinterpreted as a light period, menopause, or side effects of contraception. False-negative tests, psychological denial after trauma, irregular menstruation, and PCOS can all delay recognition.",
      "Without antenatal care there is no counselling, nutrition guidance, or drug review. Sudden labour may happen without professional care. Smoking or alcohol continues. Prematurity and birth defects become more likely.",
      "Look out for missed periods, sore breasts, spotting, nausea, cramping, bloating, fatigue, frequent urination, and sudden cravings. Home tests are not 100% accurate — visit a healthcare provider. Cryptic pregnancy is not a myth.",
    ],
  },
  {
    slug: "leave-your-vagina-alone",
    title: "Dear ladies, leave your vagina alone",
    date: "2 May 2025",
    authors: "Chiamaka Obagha, Josephine Sesugh",
    type: "article",
    image: asset("Blogg-F62S7.png"),
    excerpt:
      "Vaginal douching is still common, still harmful, and still unnecessary. The vagina is a self-cleaning organ.",
    body: [
      "Vaginal douching is the practice of rinsing the vagina with a liquid solution. Despite being discouraged by health organisations, social, cultural, and educational factors continue to drive the practice.",
      "Women douche for perceived cleanliness, odour, menstrual blood, STIs, or pregnancy prevention. Douching has not been shown to achieve any of these aims. It disturbs vaginal pH and flora, increasing the risk of bacterial vaginosis, yeast infection, pelvic inflammatory disease, cervical cancer, preterm labour, and infertility.",
      "The vagina is an internal organ that cleans itself with natural secretions and flora. The vulva — the outer area — can be washed with lukewarm water and, if desired, a mild unscented soap. Wipe front to back. Skip vaginal deodorants, sprays, gels, and tablets.",
      "The WHO and the African Federation of Obstetrics and Gynaecology advise against douching. Say no to vaginal douching.",
    ],
  },
  {
    slug: "world-immunization-week",
    title: "World Immunization Week: a simple act, a lifetime of protection",
    date: "1 May 2025",
    authors: "Blessing Subulade, Josephine Sesugh",
    type: "article",
    image: asset("AdobeExpressfile-nzWE6.png"),
    excerpt:
      "Vaccines have helped save over 150 million lives in 50 years. For women, immunisation protects reproductive health, pregnancy, and community immunity.",
    body: [
      "Every vaccine given is a step toward a healthier future. In the past 50 years, vaccines have helped save over 150 million lives worldwide — about six lives every minute.",
      "Myths persist: that healthy adult women do not need vaccines, that vaccines cause the disease, that skipping them only affects you, or that they contain toxic substances. Vaccines strengthen immunity and protect people who cannot be vaccinated.",
      "Key vaccines for women and teenage girls include HPV, Tdap, Hepatitis B, influenza, and MMR. The HPV vaccine can prevent up to 90% of cervical cancers when given before exposure. Maternal antibodies also protect newborns in their first months of life.",
    ],
  },
  {
    slug: "world-malaria-day-2025",
    title: "World Malaria Day 2025: reinvest, reimagine and reignite",
    date: "25 April 2025",
    authors: "Adedolapo Adepoju, Josephine Sesugh",
    type: "article",
    image: asset("MALARIADAY-l3ltF.png"),
    excerpt:
      "In 2023 there were an estimated 263 million new malaria cases and 597,000 deaths, 95% of them in Africa. Pregnant women and children remain most at risk.",
    body: [
      "Every 25 April, communities observe World Malaria Day. In 2023, WHO estimated 263 million new cases and about 597,000 deaths, with 95% in the African region.",
      "Malaria, caused primarily by Plasmodium falciparum, is particularly dangerous for children under five, pregnant women, and communities with limited healthcare access.",
      "This year’s theme — Reinvest, Reimagine and Reignite — calls for community prevention, stronger health systems, and policy investment. Gynix Afrika contributes through education campaigns, screenings, the Campus Ambassador Programme, and Gynix Girls’ Club.",
    ],
  },
  {
    slug: "illegal-egg-donation",
    title: "Fast cash, costly consequences: illegal egg donation in Nigeria",
    date: "23 April 2025",
    authors: "Omotolani Adesanya, Josephine Sesugh",
    type: "article",
    image: asset("Eggdonation-p4Ci-.png"),
    excerpt:
      "Unregulated egg harvesting targets students with promises of quick money. The risks include OHSS, infection, infertility, and death.",
    body: [
      "Illegal egg donation harvests human eggs in ways that violate national laws or medical guidelines — often in unregulated facilities, with underage donors, unhygienic procedures, and medical fraud.",
      "The most vulnerable are teenagers, young adults, and women with limited education. Complications include ovarian hyperstimulation syndrome, vaginal infections, internal bleeding, infertility, psychological trauma, and rights violations.",
      "Solutions include family-based education, awareness campaigns, targeted university programmes, comprehensive sex education, social media outreach, and stronger regulation of fertility clinics. The true cost is not measured in naira, but in health and futures.",
    ],
  },
  {
    slug: "safe-motherhood",
    title: "It takes a village: community action for safe motherhood",
    date: "11 April 2025",
    authors: "Praise Uwalaka, Josephine Sesugh",
    type: "article",
    image: asset("motherandchild1-muS0e.jpeg"),
    excerpt:
      "National Safe Motherhood Day is a reminder that every woman deserves a supported journey through pregnancy — not a test of survival.",
    body: [
      "April 11 is National Safe Motherhood Day. In Nigeria, approximately 512 women die per 100,000 live births. Most of these deaths are preventable.",
      "Safe motherhood means accessible, respectful care: skilled workers, responsive systems, and communities that listen. Rural women face long distances, shortages of skilled attendants, and limited emergency obstetric services.",
      "Ask better questions. Share what you know about danger signs. Speak up against myths. Hold systems accountable. Challenge harmful norms. Include men in the conversation.",
      "Through Wúndíá and health outreaches, Gynix Afrika is building a future where safe motherhood is the norm.",
    ],
  },
  {
    slug: "unspoken-burdens",
    title: "The unspoken burdens of an effective woman",
    date: "17 April 2025",
    authors: "Omotolani Adesanya, Josephine Sesugh",
    type: "article",
    image: asset("blog4-tUG0D.png"),
    excerpt:
      "Women are nearly twice as likely as men to experience anxiety. Who heals the healer?",
    body: [
      "“My mother says a woman is the backbone of every family — a healer, listener, helper, and multitasker. But who heals the healer?” WHO data shows women are nearly twice as likely as men to experience anxiety disorders.",
      "Mental health is not the absence of illness. It is the ability to breathe in a world that often weighs women down. Harmful myths — demonic possession, punishment, weakness — keep many from seeking help.",
      "Biology, psychology, and social pressure all play a role: hormonal shifts, rumination, unrealistic expectations, multiple roles, and higher rates of trauma. Barriers include financial dependence and gaps in maternal mental health support.",
      "Normalise conversation. Integrate mental health into primary and maternal care. Advocate for affordable, gender-sensitive services. Seeking help is courage, not weakness.",
    ],
  },
  {
    slug: "world-health-day-2025",
    title: "World Health Day 2025: healthy beginnings, hopeful futures",
    date: "7 April 2025",
    authors: "Blessing Subulade, Josephine Sesugh",
    type: "article",
    image: asset("IMG4012-eSmrz.png"),
    excerpt:
      "300,000 women die annually from childbirth-related complications. Nigeria records over 800 maternal deaths per 100,000 live births.",
    body: [
      "This year’s World Health Day theme, “Healthy Beginnings, Hopeful Futures,” underscores the need to improve maternal and newborn health across Africa.",
      "Worldwide, 300,000 women die annually from childbirth-related complications, and 2 million newborns do not survive their first month. Nigeria records over 800 maternal deaths per 100,000 live births and 33 newborn deaths per 1,000 live births.",
      "Proven solutions include regular antenatal care, emergency obstetric services, health insurance awareness, stronger policy implementation, and community education that includes husbands and traditional leaders.",
      "Gynix Afrika stands in this work through Wúndíá, maternal health outreaches, the Campus Ambassador Programme, and Gynix Girls’ Club.",
    ],
  },
  {
    slug: "cervical-cancer-interview",
    title: "Empowering women: a deep dive into cervical cancer",
    date: "2024",
    authors: "Josephine Sesugh with Iruoma Osonwa",
    type: "interview",
    image: asset("beige-and-white,-two-host-podcast,-event,-guest-expert,-instagram-post-1-Szf2QY.png"),
    excerpt:
      "Almost 99% of cervical cancer cases are linked to persistent HPV infection. It is preventable, and it is not a death sentence if caught early.",
    body: [
      "Cervical cancer originates in the cervix and is the fourth most common cancer affecting women globally, responsible for an estimated 342,000 deaths in 2020. Health expert Iruoma Osonwa walked us through causes, screening, treatment, and vaccination.",
      "Persistent HPV infection — not merely the presence of the virus — causes cancer-producing proteins and abnormal cervical cell change. Early symptoms may include painless bleeding after intercourse, between periods, or after menopause, plus foul-smelling discharge.",
      "It is common among women aged 15–45, and is not a death sentence if caught early. Pap smear screening is recommended for women 21–65. Stage 1 offers about a 90% survival chance; stage 4 about 30%.",
      "The HPV vaccine is best taken between 9 and 14 years, and males can take it too. In October 2023 Nigeria introduced the HPV vaccine into routine immunisation, targeting 7.7 million girls aged 9–14, provided free through the National Primary Health Care Development Agency with support from GAVI, UNICEF, and WHO.",
    ],
  },
  {
    slug: "gbv-conversation",
    title: "Breaking silence, building strength: a conversation on GBV",
    date: "2024",
    authors: "Josephine Sesugh with Sarah Kuponiyi",
    type: "interview",
    image: asset("beige-and-white,-two-host-podcast,-event,-guest-expert,-instagram-post-t8xodq--j8tMG.webp"),
    excerpt:
      "33% of Nigerian women aged 15–49 have experienced physical or sexual violence. GBV is a human rights issue, not a private family matter.",
    body: [
      "Globally, 35% of women have experienced physical or sexual intimate partner violence. According to the 2018 NDHS, 33% of Nigerian women aged 15–49 have experienced physical or sexual violence.",
      "Public health professional Sarah Kuponiyi described GBV as serious and pervasive in Nigeria, worsened by insecurity and cost-of-living crises. Effects include injuries, unwanted pregnancies, STIs, anxiety, depression, and PTSD.",
      "Adaptive measures include knowing support services, safety networks, and economic empowerment. After sexual violence: seek medical attention, preserve evidence, contact support organisations, and report to law enforcement.",
      "Changing male attitudes requires education, awareness, and positive masculinity. Early sex education helps. Relatives should not treat GBV as a private family matter. Survivors are not alone — report, seek care, and reach for support.",
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
