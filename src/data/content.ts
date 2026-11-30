export const site = {
  name: 'Stacy Shcherbakova',
  title: 'Research Software Engineer',
  tagline: 'Building software @ The Institute of Cancer Reseach',
  intro:
    'Software engineer who works directly with non-technical users and ships to production: since 2022, scoping problems with researchers, building full-stack applications, deploying them behind enterprise single sign-on, and staying on as their technical contact. In my own projects I build LLM agents with tool use and the evals needed to trust them.',
  currently: 'Leading and organising events for Nucleate UK — most recently EcoHack, following Material Hack.',
  interests: 'Passionate about AI for science — using machine learning to accelerate scientific discovery, particularly in biology and medicine. Keen to contribute to and grow the AI for science and biotech community.',
  location: 'London, UK',
  contact: {
    email: 'stacyshcherbakova@gmail.com',
    socials: [
      { label: 'Email', href: 'mailto:stacyshcherbakova@gmail.com' },
      { label: 'GitHub', href: 'https://github.com/stacyshcherbakova' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/stacyshcherbakova/' },
      { label: 'X', href: 'https://x.com/segvoid' },
      { label: 'ORCID', href: 'https://orcid.org/0009-0002-1139-6787' },
    ],
  },
};

export const cvSummary = {
  headline:
    'Research Software Engineer focused on accelerating biological discovery through AI since 2022, with a strong biomedical foundation.',
  blurb:
    'Experienced in collaborating closely with researchers to develop and deploy scalable computational tools for genomics and cancer research, from HPC-enabled pipelines to full-stack applications. Skilled in Python, machine learning, containerized infrastructure, CI/CD automation, and interdisciplinary teamwork. Interested in building AI Scientists and Robot Scientists to accelerate scientific discovery, while also exploring how AI can partially automate web-based research and operational workflows.',
  contact: 'London, UK · stacy.shcherbakova@icr.ac.uk',
};

type ExperienceImage = { src: string; alt: string };

type ExperienceBullet = string | { text: string; images?: ExperienceImage[] };

type ExperienceItem = {
  role: string;
  org: string;
  dates: string;
  bullets: ExperienceBullet[];
};

export const experience: ExperienceItem[] = [
  {
    role: 'Research Software Engineer',
    org: 'Institute of Cancer Research',
    dates: 'October 2024 – Present',
    bullets: [
      'Sole technical point of contact for the 230 researchers who used the institute’s Alma HPC cluster in the past year: resolve deployment and pipeline issues, optimise resource usage, and turn recurring requests into tooling.',
      'Shipped three internal applications end to end (FastAPI, Flask, Streamlit, React/TypeScript, SQL, Docker), from requirements gathering with non-technical researchers to deployment and support. They give researchers across the institute and international collaborators access to the analysis tools behind published papers, including FluxAtlas, which contributed to a co-authored publication.',
      'Built Green Alma, which turns the cluster’s raw SLURM accounting data into energy and carbon estimates for every job, replacing manual processing of job stats with on-demand lookups; evidence for the institute’s Green DiSC Bronze award, presented as a poster at Step Up RSE, and now being extended into compute-budget monitoring.',
      'Sole operator of around 50 containerised applications inside a locked-down institutional network behind LDAP and Microsoft Entra ID single sign-on. Cut each release from up to an hour of manual work to a few automated minutes (4–6 releases a month, saving up to ~60 hours a year) by setting up CI/CD runners on GitHub and self-hosted GitLab: images go to Docker Hub or an internal Harbor registry, and ShinyProxy pulls them automatically.',
    ],
  },
  {
    role: 'Lead',
    org: 'Nucleate UK',
    dates: 'April 2026 – Present',
    bullets: [
      'Lead and help organise events for Nucleate UK, supporting the biotech and life-sciences founder community in the UK.',
      {
        text: 'Organised EcoHack end to end: scoping the idea and the datasets for the AI track, sponsorship, catering and on-the-day logistics.',
        images: [
          { src: '/events/ecohack-1.jpg', alt: 'EcoHack — speaking to participants' },
          { src: '/events/ecohack-2.jpg', alt: 'EcoHack — group photo' },
          { src: '/events/ecohack-3.jpg', alt: 'EcoHack — in discussion with attendees' },
        ],
      },
      {
        text: 'Organised Material Hack, coordinating participants and on-the-day logistics.',
        images: [
          { src: '/events/material-hack-1.jpg', alt: 'Material Hack — Nucleate UK team' },
          { src: '/events/material-hack-2.jpg', alt: 'Material Hack — networking' },
          { src: '/events/material-hack-3.jpg', alt: 'Material Hack — audience' },
        ],
      },
    ],
  },
];

export const education = [
  {
    degree: 'MSc Computer Science',
    place: 'University College London, UK',
    dates: 'September 2023 – September 2024',
    notes:
      'Modules: Introduction to Programming · Database Fundamentals · Algorithms · Computer Architecture · App Engineering · Software Engineering · Functional Programming · Applied Deep Learning · Computer Science Project · Overall: Merit',
  },
  {
    degree: 'BSc Biomedical Sciences: Cells and Molecules',
    place: 'University College London, UK',
    dates: 'September 2020 – May 2023',
    notes:
      'Relevant Modules: Introductory Statistical Methods and Computing · Introduction to Coding for Biosciences Research · Linear Algebra for Data Science · Advanced Statistics and Machine Learning for Biosciences · Overall: First Class',
  },
];

export const skills = [
  {
    group: 'Languages',
    items: ['Python', 'TypeScript/JavaScript', 'Swift', 'SQL', 'Bash', 'R'],
  },
  {
    group: 'AI and ML',
    items: [
      'Claude API (tool use, structured outputs, prompt caching)',
      'Multi-agent systems',
      'Eval design',
      'PyTorch',
      'scikit-learn',
      'CatBoost',
      'Hugging Face',
      'LoRA fine-tuning',
    ],
  },
  {
    group: 'Full stack',
    items: ['FastAPI', 'Flask', 'Streamlit', 'REST APIs', 'React', 'PostgreSQL', 'MySQL', 'SQLAlchemy', 'pandas', 'Polars'],
  },
  {
    group: 'Deployment',
    items: [
      'Docker',
      'Harbor',
      'NGINX',
      'ShinyProxy',
      'Linux',
      'GitLab CI/CD',
      'GitHub Actions',
      'LDAP and Microsoft Entra ID SSO',
      'SLURM',
      'Nextflow',
    ],
  },
];

export const publications = [
  {
    title: 'FluxAtlas is a pan-cancer metabolic flux atlas that identifies tumor-selective dependencies and prognostic biomarkers (2026)',
    note: 'Co-author — Cell Reports',
    href: 'https://www.sciencedirect.com/science/article/pii/S2211124726011071',
  },
  {
    title: 'Designing minimal E. coli genomes using variational autoencoders (2024)',
    note: 'First author — under final review at Cell Systems',
    href: 'https://www.biorxiv.org/content/10.1101/2024.10.22.619620v2',
  },
  {
    title: 'Generative design and construction of functional plasmids with a DNA language model (2025)',
    note: 'Co-author — preprint',
    href: 'https://www.biorxiv.org/content/10.64898/2025.12.06.692736v1',
  },
];

export const projects = [
  {
    name: 'Chemistry Agent',
    description:
      'Multi-agent problem solver on the Claude API, in Python: planner, solver and verifier agents, with the solver required to route every calculation through 39 deterministic tools. Built the eval harness before trusting any result: the final suite has 45 problems (some deliberately unanswerable), precision-aware grading, and cost and latency tracking. Showed a smaller solver matched the larger one on all 45 problems at 67–72% of the cost, and that the verifier added 12% to the cost with no measurable gain on the hard set. 412 tests and CI.',
    tags: ['Python', 'Claude API', 'Multi-agent', 'Evals', 'Chemistry'],
    href: 'https://github.com/stacyshcherbakova/chemistry-agent',
  },
  {
    name: 'BenchGraph',
    description:
      'Open-source, local-first statistics and plotting app for researchers on macOS: a Swift library, CLI and SwiftUI app, with 156 tests and every statistical test checked against SciPy. Built solo from architecture and implementation to a demo with prospective researcher users that shaped the roadmap; approaching MVP.',
    tags: ['Swift', 'SwiftUI', 'Statistics', 'Open Source'],
    href: 'https://github.com/stacyshcherbakova/benchgraph',
  },
  {
    name: 'Mini Self-Driving Lab',
    description:
      'Designed and built a desktop lab-automation prototype to learn hardware for AI-driven science: a low-cost colour-mixing robot, built from scratch in November 2026. An Arduino Uno controls 3 peristaltic pumps through motor driver boards on a separate 12V supply, and reads results from an RGB colour sensor. Wrote the Arduino firmware and a simple serial command protocol, with Python scripts to dispense precise volumes and read colours. Next step: a closed loop where an optimiser proposes mixes, measures them and learns towards a target colour.',
    tags: ['Arduino (C++)', 'Python', 'pyserial', 'Motor drivers', 'I2C sensors', 'Soldering'],
  },
  {
    name: 'Style Clone Fine-tune',
    description:
      'Fine-tuned Gemma 3 4B to reply in my own texting style, entirely on a single 12 GB RTX 5070. Parsed Telegram and WhatsApp exports into (conversation, my reply) pairs and trained a 4-bit QLoRA adapter with TRL, then added a DPO stage: sampled replies from the fine-tuned model, flagged defects automatically (invented dialogue turns, repetition, rambling) and trained the model to prefer the clean ones. Compared SFT against SFT+DPO on held-out chats by defect rate and reply length, then merged the adapter to GGUF to run locally through Ollama.',
    tags: ['Python', 'PyTorch', 'QLoRA', 'DPO', 'Hugging Face', 'Ollama'],
  },
  {
    name: 'FluxAtlas',
    description:
      'Web application for exploring FluxAtlas, a pan-cancer metabolic flux atlas published in Cell Reports (2026). Built and deployed end to end at the Institute of Cancer Research, from requirements gathering with researchers to deployment and support.',
    tags: ['Research Software', 'Cancer Metabolism', 'Web App'],
    href: 'https://software.icr.ac.uk/app/flux-atlas',
  },
  {
    name: 'Genome Minimizer 2',
    description:
      "Master's thesis work: built the data pipeline and trained variational autoencoders on about 5,500 bacterial genomes to design minimal E. coli genomes, with University of Bristol collaborators testing the designs in silico in their whole-cell model.",
    tags: ['VAEs', 'Research Software', 'Synthetic Biology'],
    href: 'https://github.com/ucl-cssb/genome-minimizer-2',
  },
  {
    name: 'Week Wallpaper',
    description: 'A macOS app that turns your week into your desktop: meetings synced from Apple Calendar plus personal to-dos, rendered as a high-resolution wallpaper in four switchable designs and set via AppleScript.',
    tags: ['Python', 'Streamlit', 'macOS', 'Design'],
    href: 'https://github.com/stacyshcherbakova/week-wallpaper',
  },
];

export const researchProjects = [
  {
    title: "Master's Thesis at Prof. Chris Barnes' Lab",
    dates: 'June 2024 – September 2024',
    description:
      "Title: Minimal Bacterial Genomes using Generative Machine Learning Model. Built the data pipeline and trained variational autoencoders on about 5,500 bacterial genomes to design minimal E. coli genomes; University of Bristol collaborators tested the designs in silico in their whole-cell model. Led to a first-author paper under final review at Cell Systems and a co-authored follow-on on plasmid design with a DNA language model.",
  },
  {
    title: "Summer Project at Dr. Charles Swanton's Lab, Francis Crick Institute",
    dates: 'June – July 2023',
    description:
      'Studied ways of applying autoencoders to structural-variation data for cancer classification and investigated VAE models on gene expression data. Additionally, pre-processed and organised a 300-page document with cancer gene information into a data frame for use in future diagnostic pipelines.',
  },
  {
    title: "Bachelor's Thesis at Prof. Chris Barnes' Lab",
    dates: 'September 2022 – March 2023',
    description:
      'Title: Exploration of Variant Importance in Cancer Diagnostics using Machine Learning. Developed gradient-boosted classifiers (CatBoost) that predict cancer type from whole-genome mutation data and quantified how much each class of variant (SNVs, CNVs, SVs) contributes, with F1 scores benchmarked against a published baseline.',
  },
  {
    title: "Summer Project at Prof. Richard Mott's Lab",
    dates: 'May – September 2022',
    description:
      'Spent four months analysing rat RNA sequencing gene expression data for signatures of dominance in alternative splicing across Liver and Fat tissues, building bioinformatics analysis pipelines from scratch – an experience that motivated a longer-term interest in building more intelligent, automated systems for scientific discovery.',
  },
];

export const mentorship = {
  intro:
    'Between the ages of 11 and 14, I lived in the UK and found the transition genuinely hard. New education system, new culture, new way of doing everything. When I arrived at UCL as an international student on the Undergraduate Preparatory Certificate programme, I wanted to make that journey a bit easier for the people coming after me, so I looked for every opportunity to do that.',
  roles: [
    {
      title: 'UPCSE Biology Student Representative',
      org: 'UCL',
      dates: 'Oct 2019 – May 2020 · 8 months',
      description:
        'While still a UPC student myself, I represented the views of peers taking the biology module to programme staff and module professors. I gathered feedback, raised concerns in student rep meetings, and made sure the needs of a cohort of international students new to the UK system were actually heard.',
    },
    {
      title: 'UPC (UPCSE) Mentor',
      org: 'UCL',
      dates: 'Sep 2020 – Mar 2021 · 7 months',
      description:
        'In my first year of undergrad, I mentored incoming UPC students across two terms, right in the middle of COVID. Students were navigating remote learning far from home and the extra support really mattered. My groups had a strong show-up rate every week with cameras on, which meant a lot. That experience is what made me want to keep going with mentorship.',
    },
    {
      title: 'UPC Ambassador',
      org: 'UCL',
      dates: 'Sep 2020 – Sep 2023 · 3 years',
      description:
        'For three years I represented the UPC programme to prospective students. I hosted Zoom Q&A sessions where applicants could ask honest questions about the programme and life at UCL, and I gave campus tours to school students visiting the university. I tried to share what I actually wished someone had told me when I was in their position.',
    },
    {
      title: 'Biomedical Sciences Mentor',
      org: 'UCL',
      dates: 'Sep 2021 – Jun 2023 · 1 year 10 months',
      description:
        'In my second and third years I mentored first-year Biomedical Sciences students through their first term at UCL. I wanted to be the kind of person I would have wanted when I was starting out: someone you could ask the questions that felt too small or too obvious to ask officially, and who helped you find your feet without making a big deal of it.',
    },
  ],
};

export const certificates = [
  {
    title: 'Data Scientists Professional Training Course',
    issuer: 'Yandex School of Data Analysis',
    kind: 'certificate',
    details: 'Issued Oct 2021 · Credential ID 20212DS00828',
  },
  {
    title: 'Fundamentals of Deep Learning',
    issuer: 'NVIDIA',
    kind: 'certificate',
    details: 'Issued Sep 2022 · Credential ID 1tO0Ys3ITkGJkXM3sgBKrQ',
  },
  {
    title: 'C++ for Game Development',
    issuer: 'XYZ School',
    kind: 'course',
    details: 'Ongoing',
  },
  {
    title: 'Программа дополнительного образования "Подготовка абитуриента" по биологии Московского Государственного Университета',
    issuer: 'Moscow State University',
    kind: 'course',
    details: '2017-2019',
  },
];
