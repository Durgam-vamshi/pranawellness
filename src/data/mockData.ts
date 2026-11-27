import { Expert, Service, WorkshopOrRetreat, JournalArticle, Product } from '../types';
import heroSanctuaryImg from '../assets/images/prana_hero_sanctuary_1790530694893.jpg';
import therapyRoomImg from '../assets/images/prana_therapy_room_1790530709831.jpg';
import retreatNatureImg from '../assets/images/prana_retreat_nature_1790530722975.jpg';
import mindfulJournalImg from '../assets/images/prana_mindful_journal_1790530734399.jpg';

export const ASSET_IMAGES = {
  heroSanctuary: heroSanctuaryImg,
  therapyRoom: therapyRoomImg,
  retreatNature: retreatNatureImg,
  mindfulJournal: mindfulJournalImg,
};

export const SERVICES_DATA: Service[] = [
  {
    id: 'individual-therapy',
    title: 'Individual Therapy & Counselling',
    subtitle: 'Confidential 1-on-1 sessions grounded in evidence-based modalities',
    category: 'clinical',
    description: 'A compassionate, non-judgmental space to explore emotional challenges, anxiety, depression, grief, life transitions, interpersonal relationship patterns, and self-worth.',
    suitableFor: [
      'Adults experiencing anxiety, panic, or pervasive worry',
      'Individuals navigating low mood, burnout, or grief',
      'People working through relationship dynamics or self-esteem',
      'Anyone seeking proactive self-discovery and emotional regulation',
    ],
    whatToExpect: [
      'Comprehensive intake focusing on your personal history and current goals',
      'Collaboratively agreed therapeutic goals and pacing',
      'Evidence-based approaches (CBT, ACT, Psychodynamic, Somatic)',
      'Strict clinical confidentiality adhering to ethical standards',
    ],
    sessionDuration: '50 Minutes',
    formats: ['online', 'in_person'],
    startingFee: 1800,
    imageFallback: ASSET_IMAGES.therapyRoom,
    faqList: [
      {
        question: 'How do I know if therapy is right for me?',
        answer: 'You do not need to be in acute crisis to benefit from therapy. Whether you are dealing with everyday stress, relationship conflicts, or deep-seated emotional pain, therapy offers tools and insight to navigate life with greater clarity.'
      },
      {
        question: 'What is the frequency of sessions?',
        answer: 'Most clients begin with once-weekly sessions to build momentum and establish trust, then transition to bi-weekly or monthly sessions as self-regulation strategies take root.'
      }
    ]
  },
  {
    id: 'psychiatry-consultation',
    title: 'Psychiatry & Medical Consultations',
    subtitle: 'Comprehensive biological assessment & thoughtful pharmacological guidance',
    category: 'psychiatry',
    description: 'Evaluations conducted exclusively by certified psychiatrists (MD / DNB). We take a measured, holistic approach—exploring whether medication is clinically indicated, discussing nuances thoroughly, and coordinating closely with your therapist.',
    suitableFor: [
      'Moderate to severe depression, bipolar mood variations, or panic disorder',
      'Adult ADHD diagnostic assessments and executive functioning support',
      'Second opinions on ongoing psychotropic medications',
      'Sleep disorders, severe chronic insomnia, and psychosomatic symptoms',
    ],
    whatToExpect: [
      'In-depth 45–60 minute diagnostic interview and medical history review',
      'Transparent discussion of neurobiology and potential treatment paths',
      'Conservative medication recommendations only when clinically warranted',
      'Close monitoring of response, tolerability, and structured taper plans',
    ],
    sessionDuration: '45–60 Minutes',
    formats: ['online', 'in_person'],
    startingFee: 2500,
    imageFallback: ASSET_IMAGES.therapyRoom,
    faqList: [
      {
        question: 'Will I automatically be prescribed medication?',
        answer: 'Not necessarily. A psychiatric consultation is a thorough medical evaluation. In many instances, sleep hygiene, lifestyle interventions, or psychotherapy alone are the recommended first-line interventions.'
      },
      {
        question: 'Can I consult online for psychiatric evaluations?',
        answer: 'Yes, in compliance with telemedicine regulations. Follow-up digital prescriptions are provided through secure registered channels where clinically appropriate.'
      }
    ]
  },
  {
    id: 'online-therapy',
    title: 'Secure Online Consultations',
    subtitle: 'High-definition encrypted tele-health accessible from anywhere',
    category: 'clinical',
    description: 'Access top-tier psychologists and psychiatrists across India and international time zones from the privacy of your home. End-to-end encrypted video with integrated appointment rescheduling.',
    suitableFor: [
      'Busy professionals with demanding work schedules',
      'Individuals residing outside metropolitan mental healthcare hubs',
      'Expats and Indian diaspora seeking culturally attuned therapists',
      'Those who feel safer or more grounded consulting from home',
    ],
    whatToExpect: [
      'One-click encrypted link sent directly via email and calendar invite',
      'Zero download required; fully responsive on mobile, tablet, or desktop',
      'Private digital room with end-to-end audio/video encryption',
      'Flexible rescheduling up to 24 hours prior to appointment',
    ],
    sessionDuration: '50 Minutes',
    formats: ['online'],
    startingFee: 1800,
    imageFallback: ASSET_IMAGES.heroSanctuary,
    faqList: [
      {
        question: 'Is online therapy as effective as in-person therapy?',
        answer: 'Extensive clinical research demonstrates that tele-psychotherapy offers comparable clinical efficacy to in-person sessions for depression, anxiety, stress, and lifestyle challenges.'
      }
    ]
  },
  {
    id: 'in-person-sessions',
    title: 'In-Person Sanctuary Sessions',
    subtitle: 'Tranquil physical consulting suites designed for nervous system soothing',
    category: 'clinical',
    description: 'Step into our physical sanctuaries in Bengaluru (Indiranagar) and Delhi NCR. Thoughtfully designed with biophilic architecture, warm natural light, soundproofing, and organic textures to facilitate restorative presence.',
    suitableFor: [
      'Clients who value embodied, face-to-face therapeutic presence',
      'Individuals needing a completely neutral physical sanctuary away from home/office',
      'Expressive arts therapy and somatic grounding work',
    ],
    whatToExpect: [
      'Calm reception with herbal botanical infusions and quiet waiting nooks',
      'Soundproofed acoustic privacy designed to European studio standards',
      'Direct, unhurried consultation with senior clinicians',
      'Convenient parking and accessible transit locations',
    ],
    sessionDuration: '50 Minutes',
    formats: ['in_person'],
    startingFee: 2200,
    imageFallback: ASSET_IMAGES.therapyRoom,
    faqList: [
      {
        question: 'Where are your physical sanctuaries located?',
        answer: 'Our inaugural physical clinic is located in Indiranagar, Bengaluru, with an upcoming Delhi NCR clinic opening in Q4 2026. Online sessions are open nationwide.'
      }
    ]
  },
  {
    id: 'corporate-wellness',
    title: 'Workplace Wellbeing & Corporate Resiliency',
    subtitle: 'Evidence-based organizational mental health for forward-thinking teams',
    category: 'institutional',
    description: 'Transform organizational culture from burnout to sustainable psychological safety. Structured workshops, manager empathy training, confidential employee assistance consultations, and mental health audit programs.',
    suitableFor: [
      'Fast-scaling startups, tech companies, and enterprise organizations',
      'People & Culture leaders, HR teams, and executive management',
      'Teams experiencing hypergrowth fatigue or reorganization stress',
    ],
    whatToExpect: [
      'Pre-program organizational culture audit and anonymous pulse check',
      'Interactive masterclasses led by senior organizational psychologists',
      'Practical toolkits for cognitive fatigue and healthy workplace boundaries',
      'Strict individual privacy: no personal health data shared with employers',
    ],
    sessionDuration: 'Half-Day / Full-Day / Ongoing',
    formats: ['online', 'in_person'],
    startingFee: 35000,
    imageFallback: ASSET_IMAGES.heroSanctuary,
    faqList: [
      {
        question: 'Will our company receive private data about which employees attended therapy?',
        answer: 'Never. Praanawellcare strictly upholds medical privacy. Employers receive aggregate, anonymized engagement and attendance metrics only.'
      }
    ]
  },
  {
    id: 'student-wellness',
    title: 'Student Wellness & Academic Resilience',
    subtitle: 'Compassionate emotional support for adolescents, colleges & young adults',
    category: 'institutional',
    description: 'Specialized programs designed for schools, universities, and young adults. Addressing academic performance anxiety, competitive stress, screen-life balance, self-identity, peer dynamics, and emotional regulation.',
    suitableFor: [
      'High school and university students navigating competitive exams',
      'Parents seeking adolescent emotional development support',
      'Educational institutions establishing on-campus mental health support frameworks',
    ],
    whatToExpect: [
      'Age-appropriate, non-stigmatizing vernacular and relational safety',
      'Clear parental and guardian consent frameworks for minors under 18',
      'Cognitive resilience strategies tailored to exam cycles',
      'Digital hygiene and social media boundary development',
    ],
    sessionDuration: '45–60 Minutes / Multi-session workshops',
    formats: ['online', 'in_person'],
    startingFee: 1500,
    imageFallback: ASSET_IMAGES.retreatNature,
    faqList: [
      {
        question: 'How do you handle consent for students under 18?',
        answer: 'Consultations for minors require informed parental or legal guardian consent during intake, paired with age-appropriate confidentiality boundaries respected during sessions.'
      }
    ]
  }
];

export const EXPERTS_DATA: Expert[] = [
  {
    id: 'dr-anjali-menon',
    name: 'Dr. Anjali Menon, MD',
    designation: 'Senior Consultant Psychiatrist',
    category: 'psychiatrist',
    qualifications: 'MBBS, MD (Psychiatry), NIMHANS Alumna',
    registrationNumber: 'KMC / 58492 / 2011',
    experienceYears: 14,
    languages: ['English', 'Hindi', 'Malayalam'],
    formats: ['online', 'in_person'],
    location: 'Bengaluru Sanctuary & Tele-health',
    specialties: ['Adult Mood Disorders', 'Anxiety & Panic', 'Neurodiversity / Adult ADHD', 'Perinatal Mental Health'],
    bio: 'Dr. Anjali Menon brings 14 years of clinical psychiatry experience with training from NIMHANS. Her philosophy centers on unhurried listening and conservative, tailored medical care integrated with lifestyle and psychotherapy.',
    approach: 'Collaborative, psycho-educational, and medically prudent with a focus on holistic biological equilibrium.',
    consultationFee: 2800,
    availableDays: ['Tuesday', 'Thursday', 'Saturday'],
    imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600',
    isVerified: true
  },
  {
    id: 'aarav-sen',
    name: 'Aarav Sen, M.Phil',
    designation: 'Lead Clinical Psychologist (RCI Registered)',
    category: 'clinical_psychologist',
    qualifications: 'M.Sc, M.Phil in Clinical Psychology (RCI Reg)',
    registrationNumber: 'RCI-CRR / A87214',
    experienceYears: 9,
    languages: ['English', 'Hindi', 'Bengali'],
    formats: ['online', 'in_person'],
    location: 'Bengaluru & Tele-health',
    specialties: ['CBT & ACT', 'Workplace Burnout', 'Complex Trauma & OCD', 'Relational Difficulties'],
    bio: 'Aarav combines rigorous empirical psychology with deep human warmth. He has facilitated over 4,500 clinical hours helping high-performing professionals and young adults break self-limiting cognitive loops and reclaim vitality.',
    approach: 'Evidence-based cognitive-behavioral and acceptance-commitment therapies tailored to modern urban stressors.',
    consultationFee: 2200,
    availableDays: ['Monday', 'Wednesday', 'Friday'],
    imageUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600',
    isVerified: true
  },
  {
    id: 'dr-meera-krishnan',
    name: 'Dr. Meera Krishnan, Ph.D.',
    designation: 'Counselling Psychologist & Somatic Practitioner',
    category: 'counselling_psychologist',
    qualifications: 'Ph.D. in Psychology, Certified Somatic Experiencing®',
    registrationNumber: 'IPA / 1944 / 2016',
    experienceYears: 11,
    languages: ['English', 'Tamil', 'Hindi'],
    formats: ['online', 'in_person'],
    location: 'Bengaluru Sanctuary & Tele-health',
    specialties: ['Nervous System Regulation', 'Grief & Life Transitions', 'Attachment Healing', 'Chronic Stress'],
    bio: 'Dr. Meera integrates conversational counselling with gentle nervous system regulation. She specializes in helping clients untangle the somatic manifestations of chronic stress, emotional fatigue, and relationship burnout.',
    approach: 'Somatic, client-centered, and trauma-informed, honoring the body as an active participant in emotional wellbeing.',
    consultationFee: 2000,
    availableDays: ['Monday', 'Thursday', 'Saturday'],
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600',
    isVerified: true
  },
  {
    id: 'kabir-vaswani',
    name: 'Kabir Vaswani, M.Sc.',
    designation: 'Therapist & Mindfulness Educator',
    category: 'mindfulness_expert',
    qualifications: 'M.Sc. Counselling Psychology, Certified MBSR Teacher (Brown Univ.)',
    registrationNumber: 'ACPA / 6301 / 2018',
    experienceYears: 7,
    languages: ['English', 'Hindi'],
    formats: ['online'],
    location: 'Tele-health Nationwide',
    specialties: ['Mindfulness-Based Stress Reduction', 'Youth & Student Anxiety', 'Screen Balance', 'Habit Architecture'],
    bio: 'Kabir helps clients translate ancient mindfulness insights into actionable micro-habits for modern digital lives. His practice emphasizes breathing mechanics, attentional focus, and self-compassion.',
    approach: 'Practical mindfulness, attentional training, and cognitive reframing with non-judgmental accountability.',
    consultationFee: 1800,
    availableDays: ['Wednesday', 'Friday', 'Sunday'],
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
    isVerified: true
  }
];

export const WORKSHOPS_RETREATS_DATA: WorkshopOrRetreat[] = [
  {
    id: 'coorg-monsoon-retreat',
    title: 'The Silent Canopy: A Restorative Nervous System Retreat',
    type: 'retreat',
    categoryLabel: 'Nature Retreat',
    shortDescription: '4 days in the misty rainforest of Coorg, blending guided somatic recovery, silent walks, and digital detox.',
    fullDescription: 'Nestled on an eco-conscious coffee estate in the Western Ghats of Coorg, this immersion is created for individuals experiencing deep cognitive exhaustion. Guided by licensed psychologists and certified mindfulness teachers, participants learn restorative breathwork, forest bathing, and gentle contemplative enquiry.',
    audience: 'Individuals & couples seeking deep rest, nervous system reset, and digital detox',
    duration: '4 Days / 3 Nights',
    location: 'Coorg Foothills, Karnataka (Eco-Sanctuary)',
    dateDisplay: 'November 12–15, 2026',
    capacity: '14 Participants Maximum',
    priceDisplay: '₹34,500',
    priceNumeric: 34500,
    inclusions: [
      'Private organic stone & cedar cottage accommodation',
      'All nourishing farm-to-table Ayurvedic-inspired meals',
      'Daily guided somatic sessions and restorative yoga',
      'Forest bathing (Shinrin-yoku) guided walk through plantation',
      'Comprehensive takeaway journal & post-retreat integration call'
    ],
    facilitator: 'Dr. Meera Krishnan & Kabir Vaswani',
    status: 'few_spots',
    imageUrl: ASSET_IMAGES.retreatNature
  },
  {
    id: 'corporate-resilience-summit',
    title: 'Sustainable Velocity: Mental Hygiene for High-Growth Leaders',
    type: 'corporate',
    categoryLabel: 'Corporate Workshop',
    shortDescription: 'An interactive executive workshop addressing high-cognitive-load fatigue, psychological safety, and focus resilience.',
    fullDescription: 'Designed for engineering, leadership, and product teams experiencing rapid change. This workshop demystifies the neuroscience of cognitive overload, introduces practical boundary-setting frameworks, and provides leaders with the tools to spot early burnout in team members.',
    audience: 'Founders, VPs, Team Leads, and People & Culture Executives',
    duration: 'Full-Day (6 Hours) or Split 2 Half-Days',
    location: 'In-House (Bengaluru / Mumbai / Delhi) or Virtual Studio',
    dateDisplay: 'Monthly Cohorts / Custom Booking',
    capacity: 'Up to 35 attendees per cohort',
    priceDisplay: 'Custom Institutional Pricing',
    priceNumeric: 65000,
    inclusions: [
      'Pre-session anonymous team sentiment and stress audit',
      'Executive workbooks and boundary implementation guides',
      'Interactive scenario simulation for handling workplace distress',
      '90-day team pulse check-in'
    ],
    facilitator: 'Aarav Sen, M.Phil & Organizational Faculty',
    status: 'open',
    imageUrl: ASSET_IMAGES.heroSanctuary
  },
  {
    id: 'student-exam-confidence',
    title: 'Unshakable Mind: Managing Exam Stress & Digital Overload',
    type: 'student',
    categoryLabel: 'Student Program',
    shortDescription: 'A practical, supportive mental toolkit for high school and college students navigating competitive exams.',
    fullDescription: 'High academic expectations often trigger debilitating performance anxiety and sleep disruption. This workshop equips students with physiological tools to calm the nervous system during study blocks and tests, while fostering a healthy self-worth separate from test scores.',
    audience: 'High school students, college undergraduates, and university applicants',
    duration: '2-Hour Interactive Masterclass',
    location: 'Live Interactive Studio / Campus Partner Auditoriums',
    dateDisplay: 'Alternate Saturdays (Next: Oct 17, 2026)',
    capacity: '50 Students per batch',
    priceDisplay: '₹1,200',
    priceNumeric: 1200,
    inclusions: [
      'Interactive student resilience digital workbook',
      'Guided 5-minute audio exercises for panic reduction',
      'Parental guidance summary sheet for supportive home environments',
      'Dedicated Q&A with certified adolescent psychologist'
    ],
    facilitator: 'Kabir Vaswani & Praanawellcare Student Fellows',
    status: 'open',
    imageUrl: ASSET_IMAGES.therapyRoom
  }
];

export const PRODUCTS_DATA: Product[] = [
  {
    id: 'praanawellcare-mindful-journal',
    name: 'The Praanawellcare Mindful Reflection Journal',
    subtitle: 'Linen-bound 180-day guided companion for emotional self-awareness',
    category: 'journals',
    categoryLabel: 'Guided Journals',
    price: 1450,
    originalPrice: 1750,
    inStock: true,
    shortDescription: 'Hardcover natural oat-linen journal with 180 evidence-informed prompts designed by clinical psychologists.',
    description: 'Designed to help you build a sustainable reflective ritual without guilt or overwhelm. Divided into morning clarity prompts (3 minutes) and evening nervous system unwinding reflections (5 minutes), with bi-weekly emotional check-ins.',
    materials: [
      'Forest Stewardship Council (FSC) certified 120gsm recycled paper',
      'Natural woven oat linen hardcover with subtle gold-foil deboss',
      'Dual organic cotton ribbon place-markers',
      'Lay-flat smyth-sewn binding for comfortable writing'
    ],
    dimensions: 'A5 Size (148 x 210 mm), 224 Pages',
    ethicsNote: 'Printed using vegetable soy inks on zero-chlorine recycled acid-free paper.',
    imageUrl: ASSET_IMAGES.mindfulJournal,
    badge: 'Bestseller'
  },
  {
    id: 'cedarwood-pulse-oil',
    name: 'Grounding Cedarwood & Vetiver Pulse Oil',
    subtitle: '100% pure botanical aromatherapy roll-on for moments of acute tension',
    category: 'aromatherapy',
    categoryLabel: 'Aromatherapy',
    price: 890,
    originalPrice: 990,
    inStock: true,
    shortDescription: 'Wildcrafted Himalayan cedarwood, Indian vetiver (khus), and bergamot steeped in golden jojoba oil.',
    description: 'Formulated in consultation with aromatherapists to anchor the senses when the mind feels scattered. Apply to wrists, temples, or behind ears before deep breathing or meditation.',
    materials: [
      'Cold-pressed golden Simmondsia Chinensis (Jojoba) seed oil',
      'Steam-distilled Cedrus Deodara (Himalayan Cedarwood)',
      'Ethically harvested Vetiveria Zizanioides (Indian Khus)',
      'Amber glass bottle with surgical stainless steel roller ball'
    ],
    dimensions: '10 ml / 0.34 fl. oz.',
    ethicsNote: 'Zero synthetic fragrances, parabens, phthalates, or animal testing.',
    imageUrl: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=600',
    badge: 'Clinical Favorite'
  },
  {
    id: 'organic-zafu-cushion',
    name: 'Ergonomic Organic Buckwheat Meditation Zafu',
    subtitle: 'Hand-tailored cotton cushion designed for hip alignment and spine ease',
    category: 'meditation',
    categoryLabel: 'Meditation Support',
    price: 2650,
    inStock: true,
    shortDescription: 'Filled with cleaned natural Indian buckwheat hulls for customized ergonomic pelvic support.',
    description: 'Sitting comfortably without lower-back strain is essential for quiet mindfulness practice. This traditional pleated zafu naturally conforms to your pelvis, allowing your knees to descend comfortably and your spine to remain effortlessly upright.',
    materials: [
      'Heavyweight 100% organic cotton canvas outer cover (machine washable)',
      'Concealed brass YKK zipper for hull adjustment',
      '100% natural, triple-cleaned organic buckwheat hull filling',
      'Sturdy grab handle for easy carriage'
    ],
    dimensions: '36 cm diameter x 15 cm height (approx. 2.4 kg)',
    ethicsNote: 'Handmade by artisanal women-led textile cooperatives in Karnataka.',
    imageUrl: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'tibetan-singing-bowl',
    name: 'Hand-Hammered Bell Metal Singing Bowl',
    subtitle: '7-metal bronze singing bowl with suede-wrapped sal wood striker',
    category: 'meditation',
    categoryLabel: 'Sound & Meditation',
    price: 3200,
    inStock: true,
    shortDescription: 'Resonant harmonic frequency tuned to 432 Hz to mark transitions into mindfulness or therapy sessions.',
    description: 'Traditionally cast and hand-hammered by master metallurgists. Its enduring, multi-tonal resonance serves as a clear acoustic cue to ground the nervous system and bring wandering thoughts back into the present moment.',
    materials: [
      'Traditional 7-metal bronze bell alloy',
      'Solid sal wood mallet wrapped in vegan suede',
      'Hand-stitched organic cotton ring cushion'
    ],
    dimensions: '5.5 inch diameter, approx. 650g',
    ethicsNote: 'Directly sourced from heritage bronze craftsmen with fair compensation.',
    imageUrl: 'https://images.unsplash.com/photo-1512438248247-f0f2a5a8b7f0?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'ashwagandha-calming-tea',
    name: 'Nocturne Ashwagandha & Chamomile Calming Infusion',
    subtitle: 'Caffeine-free loose-leaf botanical blend for evening wind-down rituals',
    category: 'teas',
    categoryLabel: 'Botanical Infusions',
    price: 680,
    inStock: true,
    shortDescription: 'Whole Egyptian chamomile blossoms, adaptogenic organic Indian ashwagandha root, spearmint, and lavender.',
    description: 'Crafted as a sensory anchor for evening sleep hygiene. Steeping a warm, fragrant cup signals the shift from daytime productivity to parasympathetic rest.',
    materials: [
      'Organic Withania Somnifera (Ashwagandha) root shavings',
      'Whole Matricaria Chamomilla blossoms',
      'French Lavandula Angustifolia buds',
      'Organic Spearmint and Cardamom pod nuances'
    ],
    dimensions: '85g loose leaf (approx. 35 soothing servings)',
    ethicsNote: 'Organically grown without chemical pesticides or artificial preservatives.',
    imageUrl: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'mindful-sanctuary-box',
    name: 'The Mindful Sanctuary Care Box',
    subtitle: 'Curated wellness collection: Journal, Pulse Oil, Herbal Tea & Clay Mug',
    category: 'wellness_boxes',
    categoryLabel: 'Curated Gift Sets',
    price: 4400,
    originalPrice: 4850,
    inStock: true,
    shortDescription: 'Our signature restorative collection packaged in a reusable keepsake box with seed-embedded planting paper.',
    description: 'A thoughtful, compassionate gift for a loved one navigating a major transition, or a deliberate investment in your own emotional sanctuary. Includes the Reflection Journal, Pulse Oil, Nocturne Infusion, and an artisanal studio ceramic tea mug.',
    materials: [
      'Hardcover Praanawellcare Mindful Reflection Journal',
      'Cedarwood & Vetiver Pulse Oil (10ml)',
      'Nocturne Calming Infusion (85g tin)',
      'Handcrafted studio stoneware ceramic mug with sage glaze'
    ],
    dimensions: 'Rigid kraft keepsake box (32 x 24 x 12 cm)',
    ethicsNote: 'Packaged using 100% recyclable, plastic-free biodegradable cushioning.',
    imageUrl: ASSET_IMAGES.mindfulJournal,
    badge: 'Curated Gift'
  }
];

export const JOURNAL_ARTICLES_DATA: JournalArticle[] = [
  {
    id: 'understanding-workplace-burnout',
    slug: 'understanding-workplace-burnout',
    title: 'Beyond Fatigue: The Neurobiology of Modern Workplace Burnout',
    category: 'Work & Stress',
    excerpt: 'Burnout is not a personal failure of willpower or resilience. Discover how chronic sympathetic activation alters cognitive bandwidth and what genuine recovery requires.',
    content: `
### What Burnout Actually Is (And Isn't)

When most people speak of burnout, they often reduce it to feeling tired after a demanding week. Yet clinical psychology recognizes burnout as an involuntary physiological defense mechanism: the nervous system's response to sustained, unresolved chronic stress where the cost of coping exceeds available internal resources.

In 2019, the World Health Organization formally classified burnout in the International Classification of Diseases (ICD-11) as an occupational phenomenon characterized by three distinct dimensions:

1. **Exhaustion**: Profound cognitive, emotional, and physical depletion that sleep alone fails to restore.
2. **Mental Cynicism / Depersonalization**: Increased emotional distance from one's work, colleagues, and self.
3. **Reduced Efficacy**: A gnawing sense of incompetence, despite historical capability and dedication.

### The Brain Under Chronic Stress

Under persistent deadlines and digital hyper-connectivity, the amygdala—the brain's vigilance sentinel—remains constantly engaged. This floods the system with cortisol and catecholamines. Over months, this constant chemical bathe actually impairs the prefrontal cortex: the seat of executive function, working memory, and emotional regulation.

This is why individuals experiencing burnout report having trouble making minor decisions (such as what to order for dinner) or feel disproportionate irritation at minor obstacles.

### The False Promise of Quick Fixes

You cannot meditate or bath-bomb your way out of structural overextension. While mindfulness and self-care are invaluable grounding practices, genuine burnout recovery requires:

- **Aggressive Boundary Reconstruction**: Explicit agreements about working hours, asynchronous communication windows, and offline weekends.
- **Cognitive Decoupling**: Re-anchoring your core identity and self-worth outside of corporate metrics or social validation.
- **Somatic Downtime**: Engaging in activities with zero measurable output: walking without podcasts, gentle reading, or hands-in-the-soil gardening.
- **Professional Therapeutic Alliance**: Working with a licensed psychologist to identify people-pleasing loops, perfectionist anxiety, and fear of boundary enforcement.
    `,
    author: 'Aarav Sen, M.Phil',
    authorTitle: 'Lead Clinical Psychologist',
    reviewedBy: 'Dr. Anjali Menon, MD',
    reviewerCredentials: 'Senior Consultant Psychiatrist (NIMHANS)',
    readingTimeMinutes: 6,
    publishedDate: 'September 18, 2026',
    tags: ['Work Stress', 'Burnout', 'Cognitive Health', 'Boundaries'],
    featuredImage: ASSET_IMAGES.heroSanctuary
  },
  {
    id: 'first-therapy-session-guide',
    slug: 'first-therapy-session-guide',
    title: 'Demystifying the Intake: What Truly Happens in Your First Therapy Session',
    category: 'Therapy & Counselling',
    excerpt: 'Stepping into therapy for the first time can stir nervousness. Here is an honest, step-by-step preview of what an initial clinical consultation looks and feels like.',
    content: `
### The Courage of the First Step

Booking a therapy session is often preceded by weeks—sometimes months or years—of silent deliberation. It is completely normal to experience anxiety beforehand: *What if I freeze? What if my problems seem silly? What if the therapist judges me?*

Knowing what to anticipate can transform that anxiety into grounded curiosity.

### The Purpose of the First Session: The Intake

In clinical practice, the first consultation is termed an **Intake Assessment**. It is fundamentally a mutual discovery conversation rather than an intense psychological deep-dive.

Your therapist will typically cover four key areas:

1. **Informed Consent & Confidentiality**: Explaining how your data, notes, and disclosures are protected by clinical ethics and law.
2. **Current Presenting Concerns**: What prompted you to reach out at this specific chapter in your life? What has been feeling heavy or overwhelming?
3. **Contextual History**: Brief exploration of your family background, support systems, previous coping mechanisms, and physical health.
4. **Therapeutic Goals**: What would feeling better look like for you in tangible, everyday terms?

### You Retain Control of the Pacing

You are never obligated to share memories or traumas you do not yet feel safe discussing. A qualified, ethical therapist will never pressure you to disclose painful details before trust and emotional stability have been established.

### Assessing the Therapeutic Fit

Therapy is an intrinsically relational collaboration. Research consistently shows that the **therapeutic alliance** (the feeling of trust, empathy, and safety between you and your therapist) is the single most predictive factor of positive outcomes.

After your first session, reflect on:
- Did I feel heard, unhurried, and respected?
- Did the therapist's communication style feel clear and compassionate?
- Do I feel comfortable returning for a second conversation?
    `,
    author: 'Dr. Meera Krishnan, Ph.D.',
    authorTitle: 'Counselling Psychologist',
    reviewedBy: 'Aarav Sen, M.Phil',
    reviewerCredentials: 'Lead Clinical Psychologist (RCI)',
    readingTimeMinutes: 5,
    publishedDate: 'September 22, 2026',
    tags: ['Mental Health 101', 'First Session', 'Counselling', 'Therapist Search'],
    featuredImage: ASSET_IMAGES.therapyRoom
  },
  {
    id: 'circadian-sleep-mental-health',
    slug: 'circadian-sleep-mental-health',
    title: 'The Sleep-Emotion Loop: How Rest Recalibrates the Anxious Mind',
    category: 'Sleep & Lifestyle',
    excerpt: 'Discover why poor sleep amplifies anxious rumination, and explore 5 clinical circadian habits that signal safety to your autonomic nervous system.',
    content: `
### The Bidirectional Highway

Sleep and emotional wellbeing share an intimately intertwined, bidirectional relationship: emotional distress degrades sleep quality, and fragmented sleep dramatically impairs our capacity to regulate emotions the following day.

During rapid-eye-movement (REM) sleep, our brain undergoes what neuroscientists call "overnight therapy." The brain processes emotionally charged memories in a neurochemically calm environment (with noradrenaline suppressed). When REM sleep is cut short, memories remain raw, hyper-sensitized, and reactive.

### 5 Evidence-Informed Sleep Anchors

1. **Consistent Wake-Up Time**: Your circadian clock is primarily anchored by the time you awaken, not when you fall asleep. Wake up at the same hour daily—even after a restless night.
2. **Morning Photons**: View 10–15 minutes of natural sunlight within one hour of waking. This triggers a timely cortisol peak for daytime energy and sets a timer for melatonin release 14 hours later.
3. **The 90-Minute Digital Buffer**: The blue-enriched LED light emitted by smartphones and laptops inhibits melatonin synthesis. Adopt an analog transition hour: reading physical books, listening to calming audio, or journaling.
4. **Thermal Cooling**: The core body temperature must drop by approximately 1°C to initiate deep slow-wave sleep. Keep your bedroom pleasantly cool (between 18°C–21°C).
5. **Worry Offloading (The Evening Brain Dump)**: If your mind races with unfinished to-do lists, spend 5 minutes writing them down on physical paper before entering bed. This gives the prefrontal cortex cognitive permission to rest.
    `,
    author: 'Kabir Vaswani, M.Sc.',
    authorTitle: 'Mindfulness & Behavioral Educator',
    reviewedBy: 'Dr. Anjali Menon, MD',
    reviewerCredentials: 'Senior Consultant Psychiatrist',
    readingTimeMinutes: 7,
    publishedDate: 'September 25, 2026',
    tags: ['Sleep Hygiene', 'Circadian Biology', 'Anxiety Relief', 'Nighttime Rituals'],
    featuredImage: ASSET_IMAGES.retreatNature
  }
];

export const LAUNCH_CHECKLIST_DATA = [
  { item: 'Final logo and brand visual assets', completed: true, note: 'Botanical wordmark & brand palette active' },
  { item: 'Business email, phone number & WhatsApp business API', completed: true, note: 'Configured with concierge routing' },
  { item: 'Clinic address and confirmed physical sanctuary locations', completed: true, note: 'Indiranagar Bengaluru suite confirmed' },
  { item: 'Verified therapist, psychologist and psychiatrist profiles', completed: true, note: '4 verified clinical profiles with RCI & KMC credentials' },
  { item: 'Consultation fees, appointment availability & cancellation policy', completed: true, note: 'Transparent INR schedule & 24h cancellation rule' },
  { item: 'Workshop and retreat schedules, venues and pricing', completed: true, note: 'Coorg retreat & corporate programs scheduled' },
  { item: 'Curated product catalogue, photography, inventory & pricing', completed: true, note: '6 premium lifestyle products with full specs' },
  { item: 'Payment gateway and scheduling account credentials', completed: false, note: 'Pre-launch enquiry & booking hold mode active' },
  { item: 'Privacy policy, professional registrations and medical disclaimer', completed: true, note: 'Medical disclaimer & emergency helpline banner live' },
];
