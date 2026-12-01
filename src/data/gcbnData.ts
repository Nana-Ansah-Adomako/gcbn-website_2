/**
 * ALL SITE CONTENT LIVES HERE.
 * Edit this file to update events, team, tracks, partners and contact details.
 * Entries marked "PLACEHOLDER" must be replaced with real information before launch.
 */

export type TrackKey =
  | 'Bioinformatics & Computational Biology'
  | 'Computational Medicinal Chemistry'
  | 'Introductory Foundations'
  | 'Emerging Tracks';

export const SITE = {
  name: 'Ghana Computational Biosciences Network',
  short: 'GCBN',
  tagline: 'Advancing computational biosciences across Ghana.',
  email: 'nanaadomakoansah@gmail.com', // contact + registration inbox
  location: 'Ghana',
  socials: [
    // { label: 'LinkedIn', href: 'https://linkedin.com/company/...' },
    // { label: 'X / Twitter', href: 'https://x.com/...' },
    // { label: 'GitHub', href: 'https://github.com/...' },
  ] as { label: string; href: string }[],
};

// Prefixes the site base path so images also work on GitHub Pages (username.github.io/repo-name/)
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const GCBN_IMAGES = {
  hero: asset('src/assets/images/hero.svg'),
  bioinformatics: asset('src/assets/images/bioinformatics.svg'),
  medchem: asset('src/assets/images/medchem.svg'),
  community: asset('src/assets/images/community.svg'),
};

// Words scrolling in the ticker band under the hero
export const TICKER = ['Genomics', 'Transcriptomics', 'Systems Biology', 'Molecular Docking', 'Virtual Screening', 'Cheminformatics', 'Machine Learning', 'R', 'Python', 'Computational Epidemiology'];

/* ---------- About ---------- */
export const ABOUT = {
  mission:
    'To nurture talent, foster cross-institutional collaboration, and drive scientific innovation in bioinformatics, computational biology, and computational medicinal chemistry across Ghana.',
  vision:
    'A connected, skilled and globally competitive computational biosciences community that contributes to biomedical research and national development.',
  objectives: [
    'Deliver practical, accessible training from programming fundamentals to specialised tracks',
    'Connect students, researchers, educators and industry across institutions',
    'Create pathways to postgraduate programmes, jobs, mentorship and collaborations',
    'Support shared research projects and publication',
    'Establish campus chapters in Higher Education Institutions across Ghana',
  ],
};

/* ---------- Focus tracks ---------- */
export interface FocusTrack {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  capabilities: string[];
  topics: string[];
  imageUrl: string;
  imageAlt: string;
}

export const FOCUS_TRACKS: FocusTrack[] = [
  {
    id: 'bioinformatics-comp-bio',
    index: '01.',
    title: 'Bioinformatics & Computational Biology',
    subtitle: 'Genomic analysis, workflows, and systems biology',
    summary:
      'We build capacity in genomic analysis, bioinformatics workflows, systems biology, and data-driven approaches to understanding biological mechanisms, empowering learners and professionals to work confidently with high-throughput data.',
    capabilities: [
      'High-throughput sequencing and genomic analysis pipelines',
      'Reproducible bioinformatics workflows and biological data science',
      'Community-driven research initiatives across institutions',
    ],
    topics: ['Transcriptomics', 'Genomics', 'Systems Biology', 'Machine Learning'],
    imageUrl: GCBN_IMAGES.bioinformatics,
    imageAlt: 'Genomic sequence tracks, volcano plot and interaction networks on a monitor',
  },
  {
    id: 'comp-medicinal-chemistry',
    index: '02.',
    title: 'Computational Medicinal Chemistry',
    subtitle: 'Drug design, molecular modeling, and discovery pipelines',
    summary:
      'We develop skills in cheminformatics, molecular modeling, virtual screening, and computational drug design, helping participants contribute meaningfully to biomedical research in Ghana and beyond.',
    capabilities: [
      'Structure-based molecular modeling and ligand docking',
      'Virtual screening and compound prioritisation',
      'Computational pipelines supporting biomedical discovery',
    ],
    topics: ['Molecular Modeling', 'Docking', 'Virtual Screening', 'Cheminformatics', 'AI Drug Discovery'],
    imageUrl: GCBN_IMAGES.medchem,
    imageAlt: '3D render of a small-molecule ligand bound in a protein pocket',
  },
];

/* ---------- Community ---------- */
export const COMMUNITY_PILLARS = [
  { index: '01.', title: 'Collaborative Learning', description: 'A collaborative environment for learning, knowledge exchange and joint problem-solving across computational bioscience.' },
  { index: '02.', title: 'Cross-Institutional Networking', description: 'Connections across institutions, expertise levels and career paths.' },
  { index: '03.', title: 'Access to Opportunities', description: 'Curated postgraduate programmes, job openings, mentorship and research collaborations.' },
  { index: '04.', title: 'Research & Publication Support', description: 'Support for shared projects, publishing research and contributing to national scientific development.' },
];

/* ---------- Events ---------- */
export type EventType = 'Workshop' | 'Seminar' | 'Conference' | 'Hackathon' | 'Webinar' | 'Meetup';

export interface EventItem {
  id: string;
  title: string;
  type: EventType;
  date: string; // ISO yyyy-mm-dd (start)
  endDate?: string;
  time?: string;
  location: string;
  mode: 'In person' | 'Online' | 'Hybrid';
  summary: string;
  registerUrl?: string; // omit to hide the button
  reportUrl?: string; // optional link to a recap for past events
}

// PLACEHOLDER events: replace with real ones. Upcoming/Past is computed from `date`.
export const EVENTS: EventItem[] = [
  {
    id: 'evt-r-bootcamp',
    title: 'Introductory R & Python Bootcamp',
    type: 'Workshop',
    date: '2027-02-20',
    endDate: '2027-02-21',
    time: '09:00 – 16:00 GMT',
    location: 'Venue to be announced',
    mode: 'Hybrid',
    summary: 'Two-day hands-on foundation in R (tidyverse) and Python for biological datasets, delivered with the Ghana R-Users Community.',
  },
  {
    id: 'evt-seminar-series',
    title: 'GCBN Monthly Research Seminar',
    type: 'Seminar',
    date: '2027-03-12',
    time: '15:00 GMT',
    location: 'Online (Zoom)',
    mode: 'Online',
    summary: 'Members present ongoing work in genomics, systems biology and drug discovery, followed by open discussion.',
  },
  {
    id: 'evt-docking',
    title: 'Molecular Docking & Virtual Screening Workshop',
    type: 'Workshop',
    date: '2026-10-10',
    location: 'Kumasi',
    mode: 'In person',
    summary: 'Track-specific training on protein–ligand docking and high-throughput virtual screening.',
  },
];

/* ---------- Team ---------- */
export type TeamGroup = 'Executive Committee' | 'Advisory Board' | 'Chapter Coordinators';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  group: TeamGroup;
  affiliation: string;
  bio?: string;
  photo?: string; // use asset('src/assets/images/team/name.jpg'); initials are shown if omitted
  email?: string;
  linkedin?: string;
  orcid?: string;
}

export const TEAM_GROUPS: TeamGroup[] = ['Executive Committee', 'Advisory Board', 'Chapter Coordinators'];

// PLACEHOLDER members: replace with real people.
export const TEAM: TeamMember[] = [
  { id: 't1', name: 'Full Name', role: 'Founder & Coordinator', group: 'Executive Committee', affiliation: 'Institution', bio: 'Short 1–2 sentence bio and research interests.' },
  { id: 't2', name: 'Full Name', role: 'Training Lead', group: 'Executive Committee', affiliation: 'Institution' },
  { id: 't3', name: 'Full Name', role: 'Research & Partnerships Lead', group: 'Executive Committee', affiliation: 'Institution' },
  { id: 't4', name: 'Full Name', role: 'Advisor', group: 'Advisory Board', affiliation: 'Institution' },
  { id: 't5', name: 'Full Name', role: 'Chapter Coordinator', group: 'Chapter Coordinators', affiliation: 'University of Ghana' },
];

/* ---------- Training ---------- */
export interface WorkshopModule {
  id: string;
  code: string;
  stage: 'Introductory Training' | 'Track-Specific Training';
  track: TrackKey;
  level: 'Foundation' | 'Basic & Advanced';
  title: string;
  summary: string;
  keyTopics: string[];
  tools: string[];
  datasetFocus: string;
}

export const WORKSHOP_MODULES: WorkshopModule[] = [
  {
    id: 'intro-r-fundamentals', code: 'INTRO-R', stage: 'Introductory Training', track: 'Introductory Foundations', level: 'Foundation',
    title: 'Programming Fundamentals in R',
    summary: 'Hands-on introduction to R covering syntax, tidyverse data wrangling, descriptive statistics and data visualisation for biological and health datasets.',
    keyTopics: ['R syntax, objects, and reproducible project workflows', 'Data cleaning and transformation with tidyverse', 'Descriptive statistics for experimental and health cohorts', 'Publication-ready data visualisation'],
    tools: ['R', 'tidyverse', 'ggplot2', 'RStudio'], datasetFocus: 'Biological and public health datasets',
  },
  {
    id: 'intro-python', code: 'INTRO-PY', stage: 'Introductory Training', track: 'Introductory Foundations', level: 'Foundation',
    title: 'Programming with Python',
    summary: 'A beginner-friendly immersion into Python: syntax, data types, functions, error handling and simple scripts for scientific tasks.',
    keyTopics: ['Core syntax, variables, and data types', 'Writing modular, reusable functions', 'Error handling and debugging', 'Automating biological and chemical data tasks'],
    tools: ['Python 3', 'Jupyter', 'Standard Library'], datasetFocus: 'Scientific scripting and biological file parsing',
  },
  {
    id: 'track-bioinformatics', code: 'BIO-201', stage: 'Track-Specific Training', track: 'Bioinformatics & Computational Biology', level: 'Basic & Advanced',
    title: 'Genomics, Transcriptomics & Systems Biology',
    summary: 'Progressive modules guiding participants through real sequencing datasets, systems-level modelling and biological machine learning.',
    keyTopics: ['Genomics and sequence workflow execution', 'Differential expression analysis', 'Pathway and network analysis', 'Machine learning for biological data'],
    tools: ['R / Bioconductor', 'Python', 'Workflow Pipelines'], datasetFocus: 'High-throughput genomic and transcriptomic datasets',
  },
  {
    id: 'track-medchem', code: 'MED-202', stage: 'Track-Specific Training', track: 'Computational Medicinal Chemistry', level: 'Basic & Advanced',
    title: 'Molecular Modeling, Docking & Virtual Screening',
    summary: 'From cheminformatics descriptors to molecular docking, virtual screening and AI-driven lead optimisation.',
    keyTopics: ['Molecular modeling and target preparation', 'Protein-ligand docking and interaction analysis', 'Virtual screening workflows', 'Cheminformatics and AI-driven drug discovery'],
    tools: ['Cheminformatics Toolkits', 'Docking Engines', 'Python'], datasetFocus: 'Small-molecule libraries and protein targets',
  },
  {
    id: 'track-emerging', code: 'EMG-203', stage: 'Track-Specific Training', track: 'Emerging Tracks', level: 'Basic & Advanced',
    title: 'Health Data Science & Computational Epidemiology',
    summary: 'Adaptive modules shaped by community needs: statistical modelling, surveillance analytics and reproducible data science for public health.',
    keyTopics: ['Health data science workflows and cohort analytics', 'Computational epidemiology modelling', 'Community-driven applied research challenges'],
    tools: ['R', 'Python', 'Statistical Modeling'], datasetFocus: 'Regional epidemiological and clinical health records',
  },
];

/* ---------- Partners ---------- */
export interface Partner { name: string; role: string; description: string; href?: string }

export const PARTNERS: Partner[] = [
  {
    name: 'Ghana R-Users Community',
    role: 'Official Training Partner',
    description: 'Strengthening foundational statistical computing, tidyverse workflows and reproducible visualisation across Ghana’s computational biosciences ecosystem.',
    // href: 'https://...',
  },
];

export const TRAINING_PARTNER = PARTNERS[0];
