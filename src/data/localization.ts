import {
  ACHIEVEMENTS,
  ARCHIVE_REPOS,
  CERTIFICATIONS,
  CURRENTLY_LEARNING,
  EDUCATION,
  HERO_STATS,
  JOURNEY_TIMELINE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  SPOKEN_LANGUAGES,
  type ArchiveRepo,
  type CertificationItem,
  type EducationItem,
  type JourneyItem,
  type ProjectCategory,
  type ProjectItem,
  type SkillGroup,
  type SkillLevel,
  type StatMetric,
} from './portfolioData';
import type { PreferredReplyChannel } from '../utils/portfolioFilters';

export type AppLanguage = 'en' | 'bn';

export interface FocusArea {
  id: 'frontend' | 'fullstack' | 'simulation';
  label: string;
  title: string;
  detail: string;
}

export interface LocalizedContent {
  nav: {
    about: string;
    journey: string;
    work: string;
    credentials: string;
    contact: string;
    preferences: string;
    downloadCv: string;
    viewCv: string;
    languageToggleAria: string;
    themeToggleAria: string;
    settingsAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    preferencesTitle: string;
    closePreferencesAria: string;
    themeLabel: string;
    systemLabel: string;
    lightLabel: string;
    darkLabel: string;
    textSizeLabel: string;
    standardLabel: string;
    largeLabel: string;
    highContrastTitle: string;
    highContrastDesc: string;
    reduceMotionTitle: string;
    reduceMotionDesc: string;
    backToTopLabel: string;
    homeLabel: string;
    backToHome: string;
    nextPageLabel: string;
  };
  hero: {
    sectionLabel: string;
    welcomeGreeting: string;
    availabilityLabel: string;
    rotatingRoles: string[];
    roleLabel: string;
    locationLabel: string;
    universityLabel: string;
    universityName: string;
    standingLabel: string;
    standingValue: string;
    exploreWorkCta: string;
    contactCta: string;
    emailLabel: string;
    linkedinLabel: string;
    profile: typeof PROFILE;
    stats: StatMetric[];
    focusAreas: FocusArea[];
  };
  journey: {
    sectionLabel: string;
    heading: string;
    subheading: string;
    summaryCardTitle: string;
    summaryHighlights: string[];
    items: JourneyItem[];
    learningHeading: string;
    learningItems: string[];
  };
  work: {
    sectionLabel: string;
    heading: string;
    filterAria: string;
    categoryLabels: Record<ProjectCategory, string>;
    featuredBadge: string;
    liveSiteBadge: string;
    researchBadge: string;
    detailsButton: string;
    liveDemoLink: string;
    githubLink: string;
    archiveTitle: string;
    allReposLink: string;
    sourceLink: string;
    copyCloneLabel: string;
    copiedCloneLabel: string;
    repoColName: string;
    repoColLang: string;
    repoColUpdated: string;
    projects: ProjectItem[];
    archiveRepos: ArchiveRepo[];
  };
  credentials: {
    sectionLabel: string;
    intro: string;
    openCvButton: string;
    heading: string;
    tabsAria: string;
    tabStack: string;
    tabEducation: string;
    tabCertifications: string;
    certificationsTitle: string;
    viewCertificate: string;
    openPdfCertificate: string;
    closeCertificateAria: string;
    certificateIdLabel: string;
    languagesTitle: string;
    proficiencyLabels: Record<SkillLevel, string>;
    skillGroups: SkillGroup[];
    education: EducationItem[];
    certifications: CertificationItem[];
    achievementsTitle: string;
    achievements: typeof ACHIEVEMENTS;
    spokenLanguages: typeof SPOKEN_LANGUAGES;
  };
  ctaBanner: {
    kicker: string;
    heading: string;
    subheading: string;
    primaryCta: string;
    secondaryCta: string;
  };
  contact: {
    sectionLabel: string;
    emailLabel: string;
    copyLabel: string;
    copiedLabel: string;
    copiedToast: string;
    phoneLabel: string;
    copyPhoneLabel: string;
    copiedPhoneToast: string;
    linksLabel: string;
    whatsappLabel: string;
    heading: string;
    subheading: string;
    nameLabel: string;
    namePlaceholder: string;
    emailFieldLabel: string;
    emailPlaceholder: string;
    inquiryTypeLabel: string;
    inquiryTypeOptions: string[];
    preferredChannelLabel: string;
    channelOptions: Array<{ value: PreferredReplyChannel; label: string }>;
    includeCvLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    directDelivery: string;
    submitButton: string;
    readyLabel: string;
    thankYouPrefix: string;
    readyDescription: string;
    successToast: string;
    copyMessageLabel: string;
    copiedMessageLabel: string;
    copiedMessageToast: string;
    openEmailClient: string;
    writeAnother: string;
  };
  commandPalette: {
    triggerLabel: string;
    placeholder: string;
    emptyState: string;
    groups: {
      navigate: string;
      projects: string;
      actions: string;
    };
    actions: {
      viewCv: string;
      toggleTheme: string;
      switchLanguage: string;
      copyEmail: string;
      copyPhone: string;
    };
    footerHint: string;
  };
  footer: {
    tagline: string;
    quickNavHeading: string;
    connectHeading: string;
    copyright: string;
  };
  projectModal: {
    roleLabel: string;
    readTimeLabel: string;
    problemTitle: string;
    solutionTitle: string;
    architectureTitle: string;
    highlightsTitle: string;
    challengesTitle: string;
    stackTitle: string;
    openDemo: string;
    viewRepo: string;
    closeAria: string;
  };
  cvModal: {
    headerLabel: string;
    downloadPdf: string;
    printLabel: string;
    closeAria: string;
    summaryTitle: string;
    educationTitle: string;
    skillsTitle: string;
    projectsTitle: string;
    certificationsTitle: string;
    achievementsTitle: string;
    languagesTitle: string;
  };
}

export const LOCALIZED_PORTFOLIO: Record<AppLanguage, LocalizedContent> = {
  en: {
    nav: {
      about: 'About',
      journey: 'Journey',
      work: 'Work',
      credentials: 'Credentials',
      contact: 'Contact',
      preferences: 'Preferences',
      downloadCv: 'Download CV',
      viewCv: 'View CV',
      languageToggleAria: 'Switch site language',
      themeToggleAria: 'Toggle color theme',
      settingsAria: 'Display and accessibility settings',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      preferencesTitle: 'Display & Accessibility',
      closePreferencesAria: 'Close preferences',
      themeLabel: 'Theme',
      systemLabel: 'System',
      lightLabel: 'Light',
      darkLabel: 'Dark',
      textSizeLabel: 'Text Size',
      standardLabel: 'Standard',
      largeLabel: 'Large',
      highContrastTitle: 'High Contrast',
      highContrastDesc: 'Sharper borders & text',
      reduceMotionTitle: 'Reduce Motion',
      reduceMotionDesc: 'Minimize transitions',
      backToTopLabel: 'Back to top',
      homeLabel: 'Home',
      backToHome: 'All Sections Overview',
      nextPageLabel: 'Continue to',
    },
    hero: {
      sectionLabel: 'About',
      welcomeGreeting: 'Hello, welcome to my portfolio.',
      availabilityLabel: 'Open to work',
      rotatingRoles: ['Full-Stack Developer', 'Frontend Developer'],
      roleLabel: 'Role',
      locationLabel: 'Location',
      universityLabel: 'University',
      universityName: 'B.Sc. in CSE · Daffodil International University',
      standingLabel: 'Academic Standing',
      standingValue: 'B.Sc. CSE · Dec 2026',
      exploreWorkCta: 'Explore Work',
      contactCta: 'Get in Touch',
      emailLabel: 'Email',
      linkedinLabel: 'LinkedIn',
      profile: PROFILE,
      stats: HERO_STATS,
      focusAreas: [
        {
          id: 'frontend',
          label: 'Frontend',
          title: 'Web Interfaces',
          detail: 'Responsive UIs built with React, TypeScript, and Tailwind CSS.',
        },
        {
          id: 'fullstack',
          label: 'Backend',
          title: 'Full-Stack Systems',
          detail: 'REST APIs and databases built with Node.js, PostgreSQL, and Firebase.',
        },
        {
          id: 'simulation',
          label: '3D & ML',
          title: 'WebGL & Research',
          detail: 'Interactive Three.js simulations and symptom-based dengue ML research.',
        },
      ],
    },
    journey: {
      sectionLabel: 'Journey',
      heading: 'Experience & Research',
      subheading:
        'Machine learning research, full-stack web applications, and interactive 3D engineering.',
      summaryCardTitle: '2023 — 2026 Focus',
      summaryHighlights: [
        'B.Sc. CSE @ Daffodil International University',
        '2 Production Full-Stack Platforms Shipped',
        'ML Research & Interactive 3D WebGL',
      ],
      items: JOURNEY_TIMELINE,
      learningHeading: 'Exploring next',
      learningItems: CURRENTLY_LEARNING,
    },
    work: {
      sectionLabel: 'Work',
      heading: 'Projects & research',
      filterAria: 'Filter projects by category',
      categoryLabels: {
        All: 'All',
        'Full-Stack': 'Full-Stack',
        'Systems & 3D': 'Systems & 3D',
        'Research & ML': 'Research & ML',
      },
      featuredBadge: 'Featured',
      liveSiteBadge: 'Live Preview',
      researchBadge: 'ML Research',
      detailsButton: 'Details',
      liveDemoLink: 'Live Demo',
      githubLink: 'GitHub',
      archiveTitle: 'Open-Source Archive',
      allReposLink: 'All GitHub Repositories',
      sourceLink: 'Source',
      copyCloneLabel: 'Clone',
      copiedCloneLabel: 'Copied!',
      repoColName: 'Repository',
      repoColLang: 'Language',
      repoColUpdated: 'Updated',
      projects: PROJECTS,
      archiveRepos: ARCHIVE_REPOS,
    },
    credentials: {
      sectionLabel: 'Credentials',
      intro: 'Technical stack, academic background, and certifications.',
      openCvButton: 'View CV',
      heading: 'Skills & Education',
      tabsAria: 'Credentials sections',
      tabStack: 'Technical Stack',
      tabEducation: 'Education',
      tabCertifications: 'Certifications',
      certificationsTitle: 'Certifications',
      viewCertificate: 'View Certificate',
      openPdfCertificate: 'Open PDF Certificate',
      closeCertificateAria: 'Close certificate viewer',
      certificateIdLabel: 'Credential ID',
      languagesTitle: 'Languages',
      proficiencyLabels: {
        Beginner: 'Beginner',
        Intermediate: 'Intermediate',
        Advanced: 'Advanced',
      },
      skillGroups: SKILL_GROUPS,
      education: EDUCATION,
      certifications: CERTIFICATIONS,
      achievementsTitle: 'Achievements & Activities',
      achievements: ACHIEVEMENTS,
      spokenLanguages: SPOKEN_LANGUAGES,
    },
    ctaBanner: {
      kicker: 'Availability',
      heading: 'Open to Full-Stack Developer Roles',
      subheading:
        'Available for software engineering roles and React, TypeScript, or Node.js projects.',
      primaryCta: 'Get in Touch',
      secondaryCta: 'Connect on LinkedIn',
    },
    contact: {
      sectionLabel: 'Contact',
      emailLabel: 'Email',
      copyLabel: 'Copy',
      copiedLabel: 'Copied!',
      copiedToast: 'Email copied to clipboard',
      phoneLabel: 'Phone',
      copyPhoneLabel: 'Copy',
      copiedPhoneToast: 'Phone number copied to clipboard',
      linksLabel: 'Quick Connect',
      whatsappLabel: 'WhatsApp',
      heading: 'Get in Touch',
      subheading:
        'Open to software engineering roles, freelance projects, and technical inquiries.',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailFieldLabel: 'Email',
      emailPlaceholder: 'you@company.com',
      inquiryTypeLabel: 'Inquiry Category',
      inquiryTypeOptions: [
        'Full-Stack / Frontend Role',
        'Web Development Project',
        'Research / ML Collaboration',
        'General Inquiry',
      ],
      preferredChannelLabel: 'Preferred Channel',
      channelOptions: [
        { value: 'Email', label: 'Email' },
        { value: 'WhatsApp', label: 'WhatsApp' },
        { value: 'Phone Call', label: 'Phone Call' },
      ],
      includeCvLabel: 'Include CV dossier link and availability in reply',
      messageLabel: 'Message',
      messagePlaceholder: 'Write a brief note about your project or role...',
      directDelivery: `Generates an email draft for ${PROFILE.email}`,
      submitButton: 'Send Message',
      readyLabel: 'Ready to Send',
      thankYouPrefix: 'Thank you,',
      readyDescription: `Your message for ${PROFILE.email} is formatted and ready. Open it in your email app or copy the text below.`,
      successToast: 'Inquiry formatted and ready to send',
      copyMessageLabel: 'Copy Message',
      copiedMessageLabel: 'Copied!',
      copiedMessageToast: 'Formatted inquiry copied to clipboard',
      openEmailClient: 'Open in Email App',
      writeAnother: 'Edit or write another',
    },
    commandPalette: {
      triggerLabel: 'Search',
      placeholder: 'Search sections, projects, or actions...',
      emptyState: 'No matching section, project, or action found.',
      groups: {
        navigate: 'Navigate',
        projects: 'Projects & Research',
        actions: 'Quick Actions',
      },
      actions: {
        viewCv: 'Open CV Dossier',
        toggleTheme: 'Switch Light / Dark Theme',
        switchLanguage: 'Switch Language to বাংলা',
        copyEmail: `Copy Email (${PROFILE.email})`,
        copyPhone: `Copy Phone (${PROFILE.phone})`,
      },
      footerHint: 'Use ↑↓ to move · Enter to select · Esc to close',
    },
    footer: {
      tagline: 'Full-Stack Developer · Dhaka, Bangladesh.',
      quickNavHeading: 'Navigation',
      connectHeading: 'Connect',
      copyright: `© 2026 ${PROFILE.fullName}. All rights reserved.`,
    },
    projectModal: {
      roleLabel: 'Role',
      readTimeLabel: 'Read time',
      problemTitle: 'Problem',
      solutionTitle: 'Solution',
      architectureTitle: 'Architecture Overview',
      highlightsTitle: 'Key Features & Implementation',
      challengesTitle: 'Technical Challenges Solved',
      stackTitle: 'Technology Stack',
      openDemo: 'Open Live Demo',
      viewRepo: 'View GitHub Repository',
      closeAria: 'Close project details',
    },
    cvModal: {
      headerLabel: 'Curriculum Vitae Dossier',
      downloadPdf: 'Download PDF',
      printLabel: 'Print',
      closeAria: 'Close CV dossier',
      summaryTitle: 'Summary',
      educationTitle: 'Education',
      skillsTitle: 'Technical Skills',
      projectsTitle: 'Featured Projects & Research',
      certificationsTitle: 'Certifications',
      achievementsTitle: 'Achievements & Activities',
      languagesTitle: 'Languages',
    },
  },
  bn: {
    nav: {
      about: 'পরিচিতি',
      journey: 'অভিজ্ঞতা',
      work: 'প্রজেক্ট',
      credentials: 'যোগ্যতা',
      contact: 'যোগাযোগ',
      preferences: 'সেটিংস',
      downloadCv: 'সিভি ডাউনলোড',
      viewCv: 'সিভি দেখুন',
      languageToggleAria: 'ভাষা পরিবর্তন করুন',
      themeToggleAria: 'থিম পরিবর্তন করুন',
      settingsAria: 'ডিসপ্লে ও অ্যাক্সেসিবিলিটি সেটিংস',
      openMenuAria: 'নেভিগেশন মেনু খুলুন',
      closeMenuAria: 'নেভিগেশন মেনু বন্ধ করুন',
      preferencesTitle: 'ডিসপ্লে ও অ্যাক্সেসিবিলিটি',
      closePreferencesAria: 'সেটিংস বন্ধ করুন',
      themeLabel: 'থিম',
      systemLabel: 'সিস্টেম',
      lightLabel: 'লাইট',
      darkLabel: 'ডার্ক',
      textSizeLabel: 'ফন্টের আকার',
      standardLabel: 'সাধারণ',
      largeLabel: 'বড়',
      highContrastTitle: 'হাই কনট্রাস্ট',
      highContrastDesc: 'আরও স্পষ্ট বর্ডার ও লেখা',
      reduceMotionTitle: 'অ্যানিমেশন কমান',
      reduceMotionDesc: 'ট্রানজিশন ন্যূনতম রাখুন',
      backToTopLabel: 'উপরে যান',
      homeLabel: 'হোম',
      backToHome: 'সম্পূর্ণ পোর্টফোলিও সারসংক্ষেপ',
      nextPageLabel: 'পরবর্তী পাতা',
    },
    hero: {
      sectionLabel: 'পরিচিতি',
      welcomeGreeting: 'হ্যালো, আমার পোর্টফোলিওতে স্বাগতম।',
      availabilityLabel: 'কাজের জন্য প্রস্তুত',
      rotatingRoles: ['ফুল-স্ট্যাক ডেভেলপার', 'ফ্রন্টএন্ড ডেভেলপার'],
      roleLabel: 'পদবি',
      locationLabel: 'অবস্থান',
      universityLabel: 'বিশ্ববিদ্যালয়',
      universityName: 'বি.এসসি. ইন সিএসই · ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটি',
      standingLabel: 'শিক্ষাগত অবস্থান',
      standingValue: 'B.Sc. CSE · ডিসেম্বর ২০২৬',
      exploreWorkCta: 'প্রজেক্ট দেখুন',
      contactCta: 'যোগাযোগ করুন',
      emailLabel: 'ইমেইল',
      linkedinLabel: 'লিংকডইন',
      profile: {
        ...PROFILE,
        brandName: 'নিয়াজুল নাঈম',
        fullName: 'মোঃ নিয়াজুল ইসলাম নাঈম',
        role: 'ফুল-স্ট্যাক ডেভেলপার',
        discipline: 'কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং',
        location: 'ঢাকা, বাংলাদেশ',
        headlineTagline:
          'React, TypeScript, Node.js, PostgreSQL, Prisma, Firebase ও Three.js দিয়ে পরিচ্ছন্ন ও নির্ভরযোগ্য ওয়েব অ্যাপ্লিকেশন নির্মাণ।',
        summary:
          'ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটির সিএসই শেষ বর্ষের শিক্ষার্থী — React, TypeScript ও Node.js অ্যাপ্লিকেশন নির্মাণে অভিজ্ঞ।',
        aboutExtended:
          'ফুল-স্ট্যাক ওয়েব প্ল্যাটফর্ম, গার্মেন্টস এক্সপোর্ট সিস্টেম, Three.js থ্রিডি সিমুলেশন এবং ডেঙ্গু এমএল গবেষণায় কাজ করছি।',
      },
      stats: [
        {
          id: 'projects',
          numericTarget: 4,
          decimals: 0,
          suffix: '',
          label: 'উল্লেখযোগ্য প্রজেক্ট',
        },
        {
          id: 'repositories',
          numericTarget: 11,
          decimals: 0,
          suffix: '',
          label: 'পাবলিক রিপোজিটরি',
        },
        {
          id: 'technologies',
          numericTarget: 12,
          decimals: 0,
          suffix: '+',
          label: 'মূল প্রযুক্তি',
        },
        {
          id: 'graduation',
          numericTarget: 2026,
          decimals: 0,
          suffix: '',
          prefix: 'ডিসে ',
          label: 'সম্ভাব্য স্নাতক',
          staticDisplay: 'ডিসে ২০২৬',
        },
      ],
      focusAreas: [
        {
          id: 'frontend',
          label: 'ফ্রন্টএন্ড ও ইউআই',
          title: 'পরিচ্ছন্ন ও রেসপন্সিভ ইউআই',
          detail: 'React, TypeScript ও Tailwind CSS দিয়ে তৈরি সহজ ও আধুনিক ইন্টারফেস।',
        },
        {
          id: 'fullstack',
          label: 'ব্যাকএন্ড ও ডেটা',
          title: 'ফুল-স্ট্যাক সিস্টেমস',
          detail: 'Node.js, PostgreSQL ও Firebase ভিত্তিক নির্ভরযোগ্য এপিআই ও ডেটাবেজ।',
        },
        {
          id: 'simulation',
          label: 'থ্রিডি ও গবেষণা',
          title: 'ইন্টারেক্টিভ ওয়েব ও এমএল',
          detail: 'Three.js থ্রিডি ফিজিক্স ল্যাব ও উপসর্গ-ভিত্তিক ডেঙ্গু এমএল গবেষণা।',
        },
      ],
    },
    journey: {
      sectionLabel: 'যাত্রা',
      heading: 'অভিজ্ঞতা ও গবেষণা',
      subheading:
        'মেশিন লার্নিং গবেষণা, ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন এবং ইন্টারেক্টিভ ৩ডি ইঞ্জিনিয়ারিং।',
      summaryCardTitle: '২০২৩ — ২০২৬ মূল ধারা',
      summaryHighlights: [
        'B.Sc. CSE @ ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটি',
        '২টি পূর্ণাঙ্গ ফুল-স্ট্যাক প্ল্যাটফর্ম নির্মাণ',
        'এমএল গবেষণা ও ইন্টারেক্টিভ ৩ডি WebGL',
      ],
      items: [
        {
          ...JOURNEY_TIMELINE[0],
          period: '২০২৬ — বর্তমান',
          title: 'আন্ডারগ্র্যাজুয়েট গবেষক',
          organization: 'ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটি · ঢাকা মেডিকেল কলেজ হাসপাতাল',
          summary:
            'রোগীর উপসর্গ থেকে প্রাথমিক ডেঙ্গু শনাক্তকরণ নিয়ে গবেষণা: ১,০১৮ জন রোগীর সাক্ষাৎকার, উন্মুক্ত ডেটাসেট প্রকাশ এবং পাঁচটি মেশিন লার্নিং মডেলের তুলনা।',
          tags: ['Python', 'scikit-learn', 'গবেষণা'],
        },
        {
          ...JOURNEY_TIMELINE[1],
          period: '২০২৫ — ২০২৬',
          title: 'ফুল-স্ট্যাক ওয়েব ডেভেলপার',
          organization: 'TECHPULSE ও ThreadFlow',
          summary:
            'React, TypeScript, Node.js, PostgreSQL, Prisma ও Firebase দিয়ে পূর্ণাঙ্গ ওয়েব অ্যাপ্লিকেশন তৈরি করেছি।',
          tags: ['React', 'TypeScript', 'PostgreSQL', 'Prisma'],
        },
        {
          ...JOURNEY_TIMELINE[2],
          period: '২০২৬',
          title: '৩ডি WebGL ও গ্রাফিক্স ডেভেলপার',
          organization: 'Drop-Tower Telemetry Lab ও OpenGL',
          summary:
            'লাইভ টেলিমেট্রিসহ Three.js WebGL ফিজিক্স সিমুলেশন এবং OpenGL দৃশ্য নির্মাণ করেছি।',
          tags: ['Three.js', 'WebGL', 'C++ / OpenGL'],
        },
        {
          ...JOURNEY_TIMELINE[3],
          period: '২০২৩ — বর্তমান',
          title: 'সক্রিয় সদস্য',
          organization: 'DIU কম্পিউটার অ্যান্ড প্রোগ্রামিং ক্লাব',
          summary:
            'প্রবলেম সলভিং, সফটওয়্যার ইঞ্জিনিয়ারিং ওয়ার্কশপ এবং যৌথ কোড রিভিউতে নিয়মিত অংশগ্রহণ।',
          tags: ['প্রবলেম সলভিং', 'ওয়ার্কশপ', 'দলগত কাজ'],
        },
      ],
      learningHeading: 'পরবর্তী লক্ষ্য',
      learningItems: [
        'Next.js App Router',
        'Docker ও CI/CD',
        'Playwright টেস্টিং',
        'ডিজাইন সিস্টেম',
      ],
    },
    work: {
      sectionLabel: 'প্রজেক্ট',
      heading: 'প্রজেক্ট ও গবেষণা',
      filterAria: 'ক্যাটাগরি অনুযায়ী প্রজেক্ট ফিল্টার করুন',
      categoryLabels: {
        All: 'সবগুলো',
        'Full-Stack': 'ফুল-স্ট্যাক',
        'Systems & 3D': 'সিস্টেমস ও ৩ডি',
        'Research & ML': 'গবেষণা ও এমএল',
      },
      featuredBadge: 'নির্বাচিত',
      liveSiteBadge: 'লাইভ প্রিভিউ',
      researchBadge: 'এমএল গবেষণা',
      detailsButton: 'বিস্তারিত',
      liveDemoLink: 'লাইভ ডেমো',
      githubLink: 'গিটহাব',
      archiveTitle: 'ওপেন-সোর্স আর্কাইভ',
      allReposLink: 'সকল গিটহাব রিপোজিটরি',
      sourceLink: 'সোর্স কোড',
      copyCloneLabel: 'ক্লোন',
      copiedCloneLabel: 'কপি হয়েছে!',
      repoColName: 'রিপোজিটরি',
      repoColLang: 'ভাষা',
      repoColUpdated: 'আপডেট',
      projects: [
        {
          ...PROJECTS[0],
          subtitle: 'ইলেকট্রনিক্স ই-কমার্স প্ল্যাটফর্ম',
          summary:
            'দ্রুত পণ্য অনুসন্ধান, মাল্টি-ক্রাইটেরিয়া ফিল্টারিং, পাশাপাশি স্পেসিফিকেশন তুলনা এবং সিঙ্ক্রোনাইজড ইউজার অ্যাকাউন্টসহ নির্মিত রেসপন্সিভ স্টোরফ্রন্ট।',
          problem:
            'ল্যাপটপ বা অডিও গিয়ার তুলনা করার সময় জটিল ফিল্টার এবং ধীরগতির পেজ রিলোডের কারণে ক্রেতারা দ্রুত সিদ্ধান্ত নিতে পারেন না।',
          solution:
            'তাৎক্ষণিক ফিল্টারিং, পাশাপাশি স্পেসিফিকেশন তুলনা টেবিল এবং Firebase/PostgreSQL সমন্বিত দ্রুত React ও TypeScript স্টোরফ্রন্ট নির্মাণ করেছি।',
          architectureNote:
            'React ও TypeScript স্টোরফ্রন্টের সাথে Express.js REST API, PostgreSQL/Prisma রিলেশনাল মডেলিং এবং Firebase Auth ও Cloud Firestore সমন্বয় করা হয়েছে।',
          highlights: [
            'রেসপন্সিভ সার্চ, মাল্টি-ফ্যাসেট ফিল্টারিং, ডায়নামিক সর্টিং, পাশাপাশি প্রোডাক্ট কম্প্যারিসন, কার্ট ও চেকআউট ফ্লো তৈরি করেছি।',
            'ইউজার অ্যাকাউন্ট, প্রোডাক্ট ক্যাটালগ, উইশলিস্ট ও অর্ডার ট্র্যাকিংয়ের জন্য Firebase Authentication এবং Cloud Firestore ব্যবহার করেছি।',
            'ট্রানজ্যাকশনাল নির্ভরযোগ্যতার জন্য Express.js, PostgreSQL এবং Prisma ORM দিয়ে ব্যাকএন্ড এন্ডপয়েন্ট সাজিয়েছি।',
          ],
          challenges: [
            'ক্লায়েন্ট সাইডের অপটিমিস্টিক কার্ট ও উইশলিস্ট স্টেট Firestore এবং রিলেশনাল অর্ডারের সাথে নির্ভুলভাবে সিঙ্ক রাখা।',
            '৩৬০ পিক্সেল মোবাইল স্ক্রিনেও একাধিক পণ্যের স্পেসিফিকেশন তুলনা টেবিল পরিষ্কারভাবে উপস্থাপন করা।',
          ],
        },
        {
          ...PROJECTS[1],
          subtitle: 'গার্মেন্টস ম্যানুফ্যাকচারিং ও এক্সপোর্ট ম্যানেজমেন্ট সিস্টেম',
          summary:
            'বায়ারের পারচেজ অর্ডার, ফ্লোর প্রোডাকশন ট্র্যাকিং, ফ্যাব্রিক ইনভেন্টরি, কোয়ালিটি কন্ট্রোল এবং এক্সপোর্ট লজিস্টিকস একত্রে পরিচালনার সমন্বিত প্ল্যাটফর্ম।',
          problem:
            'গার্মেন্টস এক্সপোর্ট টিমে মার্চেন্ডাইজিং, ফ্লোর ট্র্যাকিং, কিউসি ও শিপমেন্টের তথ্য বিচ্ছিন্ন স্প্রেডশিটে থাকায় সমন্বয় ব্যাহত হয়।',
          solution:
            'পারচেজ অর্ডার থেকে প্রোডাকশন লট, ফ্যাব্রিক ইনভেন্টরি এবং শিপমেন্ট পর্যন্ত রোল-ভিত্তিক সমন্বিত ড্যাশবোর্ড তৈরি করেছি।',
          architectureNote:
            'JWT অথেনটিকেশন, কঠোর RBAC পারমিশন, REST API, PostgreSQL/Prisma এবং Firestore সিঙ্ক্রোনাইজেশন সমৃদ্ধ রোল-ভিত্তিক ড্যাশবোর্ড।',
          highlights: [
            'বায়ার অর্ডার, প্রোডাকশন শিডিউলিং, কাঁচামালের ইনভেন্টরি, কোয়ালিটি ইন্সপেকশন ও শিপমেন্ট ডিসপ্যাচ মডিউল তৈরি করেছি।',
            'PostgreSQL ও Prisma-র ওপর ভিত্তি করে JWT অথেনটিকেশন, রোল-ভিত্তিক অ্যাক্সেস কন্ট্রোল ও কাঠামোবদ্ধ REST API বাস্তবায়ন করেছি।',
            'এক্সপোর্ট কো-অর্ডিনেটর ও ফ্যাক্টরি সুপারভাইজারদের জন্য পরিচ্ছন্ন ও কার্যকর অপারেশনাল ভিউ ডিজাইন করেছি।',
          ],
          challenges: [
            'মার্চেন্ডাইজিং, কিউসি ও ডিসপ্যাচ এন্ডপয়েন্ট জুড়ে ডুপ্লিকেশন ছাড়াই কঠোর RBAC পারমিশন কার্যকর করা।',
            'ত্রুটিপূর্ণ ইউনিটের হিসাব তাৎক্ষণিকভাবে কাঁচামালের ইনভেন্টরির সাথে সমন্বয় করার ডেটা মডেল তৈরি।',
          ],
        },
        {
          ...PROJECTS[2],
          subtitle: 'ইন্টারেক্টিভ থ্রিডি ফিজিক্স ও টেলিমেট্রি সিমুলেশন',
          summary:
            'লাইভ ফ্রি-ফল কাইনেম্যাটিক্স, ব্রেকিং ডিসেলারেশন কার্ভ এবং ফ্রেম-নির্ভুল টেলিমেট্রি প্রদর্শনকারী রিয়েল-টাইম থ্রিডি ভার্টিক্যাল ড্রপ-টাওয়ার ফিজিক্স ল্যাব।',
          problem:
            'প্রচলিত পাঠ্যপুস্তকে ফ্রি-ফল কাইনেম্যাটিক্স ও ম্যাগনেটিক ব্রেকিং কেবল স্থির সমীকরণ হিসেবে থাকে, ইন্টারেক্টিভ পরীক্ষার সুযোগ সীমিত।',
          solution:
            'ডিকাপল্ড কাইনেম্যাটিক সলভার এবং রিয়েল-টাইম টেলিমেট্রি গ্রাফসহ Three.js WebGL ভার্টিক্যাল ড্রপ-টাওয়ার সিমুলেশন নির্মাণ করেছি।',
          architectureNote:
            'ডিকাপল্ড কাইনেম্যাটিক সলভার ও রিয়েল-টাইম টেলিমেট্রি স্যাম্পলিংসহ TypeScript React শেলের ভেতর Three.js ও WebGL-এ নির্মিত।',
          highlights: [
            'পরিবর্তনযোগ্য ড্রপ প্যারামিটার ও লাইভ মোশন প্লেব্যাকসহ ইন্টারেক্টিভ থ্রিডি ড্রপ-টাওয়ার টেস্ট রিগ তৈরি করেছি।',
            'WebGL রেন্ডারিংয়ের সাথে রিয়েল-টাইম বেগ, ত্বরণ ও উচ্চতার টেলিমেট্রি রিডআউট যুক্ত করেছি।',
            'ব্রাউজারে তাৎক্ষণিক পরীক্ষার জন্য Vercel-এ লাইভ ডিপ্লয় করা হয়েছে।',
          ],
          challenges: [
            '৬০fps রেন্ডারিং বজায় রাখতে Three.js ফিজিক্স স্টেপিং React রেন্ডার সাইকেল থেকে আলাদা রাখা।',
            'থ্রিডি ক্যারেজের অবস্থানের সাথে রিয়েল-টাইম বেগ ও ত্বরণ চার্টকে ফ্রেম-নির্ভুলভাবে সিঙ্ক রাখা।',
          ],
        },
        {
          ...PROJECTS[3],
          year: '২০২৬',
          role: 'আন্ডারগ্র্যাজুয়েট গবেষক · কো-ফার্স্ট অথর',
          subtitle: 'উপসর্গ-ভিত্তিক মেশিন লার্নিং গবেষণা',
          summary:
            'রোগীর উপসর্গ থেকে শুরুতেই ডেঙ্গু পজিটিভ নাকি নেগেটিভ তা বোঝার হাসপাতাল-ভিত্তিক গবেষণা, সাথে ১,০১৮ জন রোগীর উন্মুক্ত ডেটাসেট ও একটি লাইভ ওয়েব টুল।',
          problem:
            'প্রাথমিক ডেঙ্গুর উপসর্গ সাধারণ ভাইরাল জ্বরের সাথে মিলে যায়, আর ল্যাব টেস্ট সবসময় হাতের কাছে থাকে না, তাই রোগ শনাক্ত হতে দেরি হয়।',
          solution:
            'DIU রিসার্চ এথিক্স কমিটির অনুমোদন নিয়ে ঢাকা মেডিকেল কলেজ হাসপাতালের ১,০১৮ জন রোগীর প্রশ্নোত্তর সংগ্রহ করেছি, ডেটা Mendeley Data-তে প্রকাশ করেছি এবং ডেটা লিকেজ এড়িয়ে পাঁচটি মেশিন লার্নিং মডেল তুলনা করেছি।',
          architectureNote:
            'Python ও scikit-learn পাইপলাইন; প্রশিক্ষিত নিউরাল নেটওয়ার্কটি প্রজেক্ট ওয়েবসাইটে ব্রাউজারেই চলে।',
          highlights: [
            'ঢাকা মেডিকেল কলেজ হাসপাতালের ডেঙ্গু ওয়ার্ডে ১,০১৮ জন রোগীর সাক্ষাৎকার নিয়েছি (জুলাই থেকে অক্টোবর ২০২৬)।',
            'ডেটাসেট Mendeley Data-তে প্রকাশিত (doi.org/10.17632/t2h5528tc4.1)।',
            'সেরা মডেলগুলো আলাদা রাখা রোগীদের উপর ৯৮.৯৯% অ্যাকুরেসি ও ৯৯.১৫% রিকল পেয়েছে।',
            'এই গবেষণা নিয়ে একটি জার্নাল পেপারের কো-ফার্স্ট অথর (সমান অবদান), বর্তমানে সুপারভাইজারের রিভিউতে।',
          ],
          challenges: [
            'একই ধরনের জ্বর ও শরীর ব্যথার সাধারণ ভাইরাল লক্ষণ থেকে ডেঙ্গু-পজিটিভ উপসর্গের ধরন আলাদা করা।',
            'টেস্টের ফল জানার পর রোগীরা যে উত্তর দিয়েছেন, তার উপর ফলাফল কতটা নির্ভর করে তা যাচাই করা।',
          ],
        },
      ],
      archiveRepos: [
        {
          ...ARCHIVE_REPOS[0],
          updatedAt: '২০২৬',
          description:
            'OpenGL ব্যবহার করে ঐতিহ্যবাহী বাজারের পরিবেশ মডেলিং করা ইন্টারেক্টিভ টুডি/থ্রিডি কম্পিউটার গ্রাফিক্স দৃশ্য।',
        },
        {
          ...ARCHIVE_REPOS[1],
          updatedAt: '২০২৫',
          description:
            'সুশৃঙ্খল ফাইল অপারেশন, পারমিশন এবং ডিরেক্টরি ব্যবস্থাপনার জন্য Bash-চালিত অপারেটিং সিস্টেম ইউটিলিটি।',
        },
        {
          ...ARCHIVE_REPOS[2],
          updatedAt: '২০২৪',
          description:
            'ফ্যাব্রিক, সরবরাহকারী ও স্বয়ংক্রিয় অর্ডার হিসাব ট্র্যাক করার জন্য অবজেক্ট-ওরিয়েন্টেড গার্মেন্টস ইনভেন্টরি অ্যাপ্লিকেশন।',
        },
      ],
    },
    credentials: {
      sectionLabel: 'যোগ্যতা',
      intro: 'প্রযুক্তিগত দক্ষতা, শিক্ষাগত যোগ্যতা এবং যাচাইকৃত সার্টিফিকেটসমূহ।',
      openCvButton: 'সিভি দেখুন',
      heading: 'দক্ষতা ও শিক্ষাগত পটভূমি',
      tabsAria: 'যোগ্যতা বিভাগসমূহ',
      tabStack: 'টেকনিক্যাল স্ট্যাক',
      tabEducation: 'শিক্ষাগত যোগ্যতা',
      tabCertifications: 'সার্টিফিকেশন',
      certificationsTitle: 'সার্টিফিকেশন',
      viewCertificate: 'সার্টিফিকেট দেখুন',
      openPdfCertificate: 'পিডিএফ সার্টিফিকেট খুলুন',
      closeCertificateAria: 'সার্টিফিকেট প্রিভিউ বন্ধ করুন',
      certificateIdLabel: 'সার্টিফিকেট আইডি',
      languagesTitle: 'ভাষা দক্ষতা',
      proficiencyLabels: {
        Beginner: 'প্রাথমিক',
        Intermediate: 'মধ্যম',
        Advanced: 'দক্ষ',
      },
      skillGroups: [
        {
          ...SKILL_GROUPS[0],
          category: 'প্রোগ্রামিং ল্যাঙ্গুয়েজ',
        },
        {
          ...SKILL_GROUPS[1],
          category: 'ওয়েব ও ফ্রন্টএন্ড',
        },
        {
          ...SKILL_GROUPS[2],
          category: 'ব্যাকএন্ড ও ডেটাবেজ',
        },
        {
          ...SKILL_GROUPS[3],
          category: 'ইঞ্জিনিয়ারিং ও ডিপ্লয়মেন্ট',
        },
      ],
      education: [
        {
          degree: 'ব্যাচেলর অব সায়েন্স ইন কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং',
          institution: 'ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটি',
          boardOrLocation: 'ঢাকা, বাংলাদেশ',
          period: 'সম্ভাব্য ডিসেম্বর ২০২৬',
          metricLabel: 'ধরন',
          metricValue: 'শেষ বর্ষ · সিএসই',
          description:
            'ডেটা স্ট্রাকচার, অ্যালগরিদম, ডিবিএমএস, অপারেটিং সিস্টেম, সফটওয়্যার ইঞ্জিনিয়ারিং, কম্পিউটার গ্রাফিক্স এবং মেশিন লার্নিং কোর্সওয়ার্ক।',
        },
        {
          degree: 'উচ্চ মাধ্যমিক সার্টিফিকেট (HSC), বিজ্ঞান',
          institution: 'নিয়ামতপুর সরকারি কলেজ',
          boardOrLocation: 'রাজশাহী বোর্ড',
          period: '২০২১',
          metricLabel: 'বিভাগ',
          metricValue: 'বিজ্ঞান',
          description: 'রাজশাহী শিক্ষা বোর্ডের অধীনে বিজ্ঞান বিভাগ থেকে উচ্চ মাধ্যমিক সম্পন্ন।',
        },
        {
          degree: 'মাধ্যমিক স্কুল সার্টিফিকেট (SSC), বিজ্ঞান',
          institution: 'নিয়ামতপুর সরকারি মডেল উচ্চ বিদ্যালয়',
          boardOrLocation: 'রাজশাহী বোর্ড',
          period: '২০১৯',
          metricLabel: 'বিভাগ',
          metricValue: 'বিজ্ঞান',
          description: 'রাজশাহী শিক্ষা বোর্ডের অধীনে বিজ্ঞান বিভাগ থেকে মাধ্যমিক সম্পন্ন।',
        },
      ],
      certifications: [
        {
          ...CERTIFICATIONS[0],
          focus: 'Microsoft Copilot, Generative AI ও Responsible AI',
          year: 'জুলাই ২০২৬',
        },
        {
          ...CERTIFICATIONS[1],
          focus: 'ইউনিট ১: এজেন্ট ফাউন্ডেশন ও টুল-ইউজ ওয়ার্কফ্লো',
          year: 'জুলাই ২০২৬',
        },
        {
          ...CERTIFICATIONS[2],
          focus: 'কাঠামোবদ্ধ প্রম্পট ডিজাইন ও মডেল ইভ্যালুয়েশন',
          year: 'জুলাই ২০২৬',
        },
        {
          ...CERTIFICATIONS[3],
          focus: 'ক্লাউড আর্কিটেকচার, কম্পিউট, স্টোরেজ ও নিরাপত্তা',
          year: '২০২৫',
        },
      ],
      achievementsTitle: 'অর্জন ও কার্যক্রম',
      achievements: [
        {
          title: 'সক্রিয় সদস্য',
          organization: 'DIU কম্পিউটার অ্যান্ড প্রোগ্রামিং ক্লাব (DIU CPC)',
          detail:
            'অ্যালগরিদমিক প্রশিক্ষণ, সফটওয়্যার ইঞ্জিনিয়ারিং ওয়ার্কশপ এবং বিভিন্ন প্রযুক্তিগত আয়োজনে সহপাঠীদের সাথে যৌথভাবে কাজ করছি।',
          year: '২০২৩ — বর্তমান',
        },
      ],
      spokenLanguages: [
        { language: 'বাংলা', proficiency: 'মাতৃভাষা' },
        { language: 'ইংরেজি', proficiency: 'পেশাদার' },
        { language: 'হিন্দি', proficiency: 'কথোপকথন' },
      ],
    },
    ctaBanner: {
      kicker: 'উপলব্ধতা',
      heading: 'ফুল-স্ট্যাক ডেভেলপার পদের জন্য উন্মুক্ত',
      subheading:
        'সফটওয়্যার ইঞ্জিনিয়ারিং পদ এবং React, TypeScript বা Node.js প্রজেক্টে কাজের জন্য প্রস্তুত।',
      primaryCta: 'যোগাযোগ করুন',
      secondaryCta: 'লিংকডইনে যুক্ত হোন',
    },
    contact: {
      sectionLabel: 'যোগাযোগ',
      emailLabel: 'ইমেইল',
      copyLabel: 'কপি',
      copiedLabel: 'কপি হয়েছে!',
      copiedToast: 'ইমেইল ঠিকানা ক্লিপবোর্ডে কপি হয়েছে',
      phoneLabel: 'ফোন',
      copyPhoneLabel: 'কপি',
      copiedPhoneToast: 'ফোন নম্বর ক্লিপবোর্ডে কপি হয়েছে',
      linksLabel: 'দ্রুত যোগাযোগ',
      whatsappLabel: 'হোয়াটসঅ্যাপ',
      heading: 'যোগাযোগ করুন',
      subheading:
        'সফটওয়্যার ইঞ্জিনিয়ারিং রোল, ফ্রিল্যান্স প্রজেক্ট এবং প্রযুক্তিগত জিজ্ঞাসার জন্য উন্মুক্ত।',
      nameLabel: 'নাম',
      namePlaceholder: 'আপনার নাম',
      emailFieldLabel: 'ইমেইল',
      emailPlaceholder: 'you@company.com',
      inquiryTypeLabel: 'বিষয়ের ধরন',
      inquiryTypeOptions: [
        'ফুল-স্ট্যাক / ফ্রন্টএন্ড পদ',
        'ওয়েব ডেভেলপমেন্ট প্রজেক্ট',
        'গবেষণা ও এমএল সহযোগিতা',
        'সাধারণ যোগাযোগ',
      ],
      preferredChannelLabel: 'পছন্দের মাধ্যম',
      channelOptions: [
        { value: 'Email', label: 'ইমেইল' },
        { value: 'WhatsApp', label: 'হোয়াটসঅ্যাপ' },
        { value: 'Phone Call', label: 'ফোন কল' },
      ],
      includeCvLabel: 'উত্তরে সিভি লিংক ও সময়সূচি সংযুক্ত করুন',
      messageLabel: 'বার্তা',
      messagePlaceholder: 'প্রজেক্ট বা সুযোগ সম্পর্কে সংক্ষেপে লিখুন...',
      directDelivery: `${PROFILE.email} ঠিকানায় ইমেইল ড্রাফট তৈরি হবে`,
      submitButton: 'বার্তা পাঠান',
      readyLabel: 'পাঠানোর জন্য প্রস্তুত',
      thankYouPrefix: 'ধন্যবাদ,',
      readyDescription: `${PROFILE.email} ঠিকানায় পাঠানোর জন্য আপনার বার্তাটি সুন্দরভাবে প্রস্তুত করা হয়েছে। নিচে থেকে ইমেইল অ্যাপে খুলুন বা কপি করুন।`,
      successToast: 'বার্তাটি পাঠানোর জন্য প্রস্তুত হয়েছে',
      copyMessageLabel: 'বার্তা কপি করুন',
      copiedMessageLabel: 'কপি হয়েছে!',
      copiedMessageToast: 'প্রস্তুতকৃত বার্তা ক্লিপবোর্ডে কপি হয়েছে',
      openEmailClient: 'ইমেইল অ্যাপে খুলুন',
      writeAnother: 'সম্পাদনা বা নতুন বার্তা লিখুন',
    },
    commandPalette: {
      triggerLabel: 'সার্চ',
      placeholder: 'সেকশন, প্রজেক্ট বা দ্রুত অ্যাকশন খুঁজুন...',
      emptyState: 'কোনো মিল পাওয়া যায়নি।',
      groups: {
        navigate: 'সেকশনসমূহ',
        projects: 'প্রজেক্ট ও গবেষণা',
        actions: 'দ্রুত অ্যাকশন',
      },
      actions: {
        viewCv: 'সিভি দেখুন',
        toggleTheme: 'লাইট / ডার্ক থিম পরিবর্তন',
        switchLanguage: 'ভাষা English করুন',
        copyEmail: `ইমেইল কপি (${PROFILE.email})`,
        copyPhone: `ফোন নম্বর কপি (${PROFILE.phone})`,
      },
      footerHint: '↑↓ দিয়ে বাছুন · Enter চাপুন · Esc দিয়ে বন্ধ করুন',
    },
    footer: {
      tagline: 'ফুল-স্ট্যাক ডেভেলপার · ঢাকা, বাংলাদেশ।',
      quickNavHeading: 'নেভিগেশন',
      connectHeading: 'সংযুক্তি',
      copyright: '© ২০২৬ মোঃ নিয়াজুল ইসলাম নাঈম। সর্বস্বত্ব সংরক্ষিত।',
    },
    projectModal: {
      roleLabel: 'ভূমিকা',
      readTimeLabel: 'পড়ার সময়',
      problemTitle: 'সমস্যা',
      solutionTitle: 'সমাধান',
      architectureTitle: 'আর্কিটেকচার সারসংক্ষেপ',
      highlightsTitle: 'মূল ফিচার ও বাস্তবায়ন',
      challengesTitle: 'প্রযুক্তিগত চ্যালেঞ্জ ও সমাধান',
      stackTitle: 'প্রযুক্তি স্ট্যাক',
      openDemo: 'লাইভ ডেমো দেখুন',
      viewRepo: 'গিটহাব রিপোজিটরি দেখুন',
      closeAria: 'প্রজেক্ট বিস্তারিত বন্ধ করুন',
    },
    cvModal: {
      headerLabel: 'কারিকুলাম ভিটা (সিভি)',
      downloadPdf: 'পিডিএফ ডাউনলোড',
      printLabel: 'প্রিন্ট',
      closeAria: 'সিভি বন্ধ করুন',
      summaryTitle: 'সারসংক্ষেপ',
      educationTitle: 'শিক্ষাগত যোগ্যতা',
      skillsTitle: 'প্রযুক্তিগত দক্ষতা',
      projectsTitle: 'উল্লেখযোগ্য প্রজেক্ট ও গবেষণা',
      certificationsTitle: 'সার্টিফিকেশন',
      achievementsTitle: 'অর্জন ও কার্যক্রম',
      languagesTitle: 'ভাষা দক্ষতা',
    },
  },
};

export function getLocalizedPortfolio(language: AppLanguage): LocalizedContent {
  return LOCALIZED_PORTFOLIO[language] ?? LOCALIZED_PORTFOLIO.en;
}
