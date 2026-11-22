import test from 'node:test';
import assert from 'node:assert/strict';
import { getLocalizedPortfolio } from '../data/localization';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  HERO_STATS,
  JOURNEY_TIMELINE,
  PROFILE,
  PROJECTS,
} from '../data/portfolioData';
import {
  CONTENT_REVEAL_INITIAL,
  CONTENT_REVEAL_VISIBLE,
  SOCIAL_LINK_TAP,
  getContentRevealMotion,
  getSocialHoverPose,
  getStaggerTransition,
  shouldRevealFromObserver,
} from './motionPresets';
import {
  countProjectsByCategory,
  estimateProjectReadTimeMinutes,
  filterProjectsByCategory,
  formatProjectReadTime,
  getRepoLanguageDotClass,
  getSkillProficiencyDots,
  isHoneypotTriggered,
  splitWelcomeWords,
  stepTypewriterState,
  validateContactForm,
} from './portfolioFilters';
import { calculateScrollProgress, shouldShowBackToTop } from './scrollProgress';
import {
  cycleThemePreference,
  getActiveSectionFromPositions,
  resolveThemeMode,
} from './theme';
import {
  SECTION_LINK_COLOR_CLASSES,
  buildGitCloneCommand,
  computeMagneticTilt,
  computePointerSpotlight,
  getGlassSurfaceClass,
  getSegmentedContainerClass,
  getSegmentedOptionClass,
} from './uiClasses';
import {
  filterCommandItems,
  formatInquiryText,
  wrapCommandIndex,
} from './commandPalette';
import {
  PAGE_ROUTES,
  getPageTitle,
  getPathForRoute,
  isSameSiteInternalNavigation,
  parseRouteFromPathname,
} from './routing';

test('filterProjectsByCategory returns all projects when All is selected', () => {
  const result = filterProjectsByCategory(PROJECTS, 'All');
  assert.equal(result.length, PROJECTS.length);
});

test('filterProjectsByCategory isolates Full-Stack projects accurately', () => {
  const result = filterProjectsByCategory(PROJECTS, 'Full-Stack');
  assert.equal(result.length, 2);
  assert.deepEqual(
    result.map((item) => item.id),
    ['techpulse', 'threadflow']
  );
});

test('countProjectsByCategory matches filtered length for every category', () => {
  assert.equal(countProjectsByCategory(PROJECTS, 'Systems & 3D'), 1);
  assert.equal(countProjectsByCategory(PROJECTS, 'Research & ML'), 1);
  assert.equal(countProjectsByCategory(PROJECTS, 'All'), 4);
});

test('validateContactForm rejects empty or malformed fields with explicit errors', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    message: 'Hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);
});

test('validateContactForm returns localized Bangla errors when bn is active', () => {
  const invalidBn = validateContactForm(
    { name: '', email: 'bad', message: 'short' },
    'bn'
  );
  assert.equal(invalidBn.valid, false);
  assert.equal(invalidBn.errors.name?.includes('অনুগ্রহ'), true);
  assert.equal(invalidBn.errors.email?.includes('ইমেইল'), true);
  assert.equal(invalidBn.errors.message?.includes('সংক্ষিপ্ত'), true);
});

test('validateContactForm accepts valid contact submission', () => {
  const valid = validateContactForm({
    name: 'Rafiq Hasan',
    email: 'rafiq@example.com',
    message: 'Interested in collaborating on a React and TypeScript web platform.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('isHoneypotTriggered identifies populated spam trap safely', () => {
  assert.equal(isHoneypotTriggered(''), false);
  assert.equal(isHoneypotTriggered('   '), false);
  assert.equal(isHoneypotTriggered(undefined), false);
  assert.equal(isHoneypotTriggered('Spam Corp'), true);
});

test('calculateScrollProgress clamps cleanly between 0 and 100', () => {
  assert.equal(calculateScrollProgress(0, 2000, 900), 0);
  assert.equal(calculateScrollProgress(-50, 2000, 900), 0);
  assert.equal(calculateScrollProgress(550, 2000, 900), 50);
  assert.equal(calculateScrollProgress(1100, 2000, 900), 100);
  assert.equal(calculateScrollProgress(1500, 2000, 900), 100);
  assert.equal(calculateScrollProgress(100, 800, 900), 0);
});

test('shouldShowBackToTop triggers strictly after 400px scroll', () => {
  assert.equal(shouldShowBackToTop(0), false);
  assert.equal(shouldShowBackToTop(250), false);
  assert.equal(shouldShowBackToTop(399), false);
  assert.equal(shouldShowBackToTop(400), true);
  assert.equal(shouldShowBackToTop(820), true);
  assert.equal(shouldShowBackToTop(Number.NaN), false);
  assert.equal(shouldShowBackToTop(Number.POSITIVE_INFINITY), false);
});

test('ACHIEVEMENTS excludes Take Off Programming Contest finalist entry', () => {
  const serialized = JSON.stringify(ACHIEVEMENTS).toLowerCase();
  assert.equal(serialized.includes('take off'), false);
  assert.equal(serialized.includes('finalist'), false);
  assert.equal(ACHIEVEMENTS.length, 1);
});

test('PROFILE, EDUCATION, HERO_STATS, and JOURNEY_TIMELINE match core factual metrics', () => {
  assert.equal(PROFILE.summary.includes('final-year'), true);
  assert.equal(EDUCATION[0].period, 'Expected December 2026');
  assert.equal(HERO_STATS.length, 4);
  assert.equal(JOURNEY_TIMELINE.length, 4);
  assert.equal(PROJECTS.filter((p) => p.featured).length, 2);
});

test('getLocalizedPortfolio maintains full structural parity between English and Bangla', () => {
  const en = getLocalizedPortfolio('en');
  const bn = getLocalizedPortfolio('bn');
  assert.equal(en.work.projects.length, bn.work.projects.length);
  assert.equal(en.work.archiveRepos.length, bn.work.archiveRepos.length);
  assert.equal(en.credentials.skillGroups.length, bn.credentials.skillGroups.length);
  assert.equal(en.credentials.education.length, bn.credentials.education.length);
  assert.equal(en.credentials.certifications.length, bn.credentials.certifications.length);
  assert.equal(en.journey.items.length, bn.journey.items.length);
  assert.equal(en.journey.learningItems.length, bn.journey.learningItems.length);
  assert.equal(en.hero.stats.length, bn.hero.stats.length);
  assert.equal(en.hero.focusAreas.length, 3);
  assert.equal(bn.hero.focusAreas.length, 3);
  assert.equal(en.credentials.achievements.length, bn.credentials.achievements.length);
  assert.notEqual(en.credentials.achievementsTitle, bn.credentials.achievementsTitle);
  assert.notEqual(en.nav.about, bn.nav.about);
  assert.notEqual(en.ctaBanner.heading, bn.ctaBanner.heading);
});

test('resolveThemeMode and cycleThemePreference handle system, light, and dark modes', () => {
  assert.equal(resolveThemeMode('system', true), 'dark');
  assert.equal(resolveThemeMode('system', false), 'light');
  assert.equal(resolveThemeMode('light', true), 'light');
  assert.equal(resolveThemeMode('dark', false), 'dark');
  assert.equal(cycleThemePreference('system', true), 'light');
  assert.equal(cycleThemePreference('system', false), 'dark');
  assert.equal(cycleThemePreference('dark', false), 'light');
  assert.equal(cycleThemePreference('light', true), 'dark');
});

test('getActiveSectionFromPositions tracks section top thresholds accurately', () => {
  assert.equal(
    getActiveSectionFromPositions([
      { id: 'about', top: 0 },
      { id: 'journey', top: 600 },
      { id: 'work', top: 1200 },
    ]),
    'about'
  );
  assert.equal(
    getActiveSectionFromPositions([
      { id: 'about', top: -700 },
      { id: 'journey', top: 90 },
      { id: 'work', top: 640 },
    ]),
    'journey'
  );
  assert.equal(
    getActiveSectionFromPositions([
      { id: 'about', top: -1500 },
      { id: 'journey', top: -800 },
      { id: 'work', top: -50 },
    ]),
    'work'
  );
});

test('getSkillProficiencyDots and getRepoLanguageDotClass return expected tokens', () => {
  assert.equal(getSkillProficiencyDots('Beginner'), 1);
  assert.equal(getSkillProficiencyDots('Intermediate'), 2);
  assert.equal(getSkillProficiencyDots('Advanced'), 3);
  assert.ok(getRepoLanguageDotClass('TypeScript').includes('--accent'));
  assert.ok(getRepoLanguageDotClass('Shell').includes('--highlight'));
});

test('getStaggerTransition computes bounded stagger delays', () => {
  assert.equal(getStaggerTransition(-2).delay, 0);
  assert.equal(getStaggerTransition(0).delay, 0);
  assert.equal(getStaggerTransition(2).delay, 0.08);
  assert.equal(getStaggerTransition(10).delay, 0.14);
});

test('shouldRevealFromObserver handles viewport entry, latching, scrolled-past, and disabled states', () => {
  assert.equal(
    shouldRevealFromObserver({ isIntersecting: false, boundingTop: 420, alreadyRevealed: false }),
    false
  );
  assert.equal(
    shouldRevealFromObserver({ isIntersecting: true, boundingTop: 320, alreadyRevealed: false }),
    true
  );
  assert.equal(
    shouldRevealFromObserver({
      isIntersecting: false,
      boundingTop: 420,
      alreadyRevealed: true,
      once: true,
    }),
    true
  );
  assert.equal(
    shouldRevealFromObserver({
      isIntersecting: false,
      boundingTop: -120,
      alreadyRevealed: false,
    }),
    true
  );
  assert.equal(
    shouldRevealFromObserver({
      isIntersecting: false,
      boundingTop: 420,
      alreadyRevealed: false,
      disabled: true,
    }),
    true
  );
});

test('getContentRevealMotion and social hover helpers preserve clean motion bounds', () => {
  const pending = getContentRevealMotion(false, 1);
  const revealed = getContentRevealMotion(true, 2);
  assert.deepEqual(pending.animate, CONTENT_REVEAL_INITIAL);
  assert.deepEqual(revealed.animate, CONTENT_REVEAL_VISIBLE);
  assert.equal(revealed.transition.delay, 0.08);

  const even = getSocialHoverPose(0);
  const odd = getSocialHoverPose(1);
  assert.equal(even.scale > 1, true);
  assert.equal(odd.scale, even.scale);
  assert.equal(even.rotate < 0, true);
  assert.equal(odd.rotate > 0, true);
  assert.equal(SOCIAL_LINK_TAP.scale < 1, true);
});

test('uiClasses distinguishes selected segmented options and frosted glass variants', () => {
  const selected = getSegmentedOptionClass(true, 'md');
  const unselected = getSegmentedOptionClass(false, 'md');
  assert.equal(selected.includes('bg-[var(--accent)]'), true);
  assert.equal(unselected.includes('bg-[var(--accent)]'), false);
  assert.equal(getSegmentedContainerClass().includes('glass-panel'), true);
  assert.equal(Object.keys(SECTION_LINK_COLOR_CLASSES).length, 5);
  assert.equal(getGlassSurfaceClass('card', true), 'glass-card glass-card-interactive');
  assert.equal(getGlassSurfaceClass('panel'), 'glass-panel');
  assert.equal(getGlassSurfaceClass('elevated'), 'glass-elevated');
  assert.equal(getGlassSurfaceClass('chip'), 'glass-chip');
});

test('portfolio identity, live project screenshots, and certificate assets are consistent and deduplicated', () => {
  assert.equal(PROFILE.role, 'Full-Stack Developer');
  assert.equal(HERO_STATS.some((stat) => stat.id === 'cgpa'), false);
  const deployedProjects = PROJECTS.filter((project) => Boolean(project.liveUrl));
  assert.equal(deployedProjects.length, 3);
  for (const project of deployedProjects) {
    assert.ok(project.previewImage?.startsWith('/assets/projects/'));
  }
  assert.ok(PROFILE.cvPdfPath.startsWith('/assets/docs/'));
  const certUrls = CERTIFICATIONS.map((c) => c.credentialUrl).filter(Boolean);
  assert.equal(certUrls.length, 3);
  assert.equal(new Set(certUrls).size, 3);
  for (const url of certUrls) {
    assert.ok(url?.startsWith('/assets/certificates/'));
  }

  const dengueEn = PROJECTS.find((p) => p.id === 'dengue-ml');
  assert.ok(dengueEn);
  const dengueEnText = JSON.stringify(dengueEn).toLowerCase();
  assert.equal(dengueEnText.includes('symptom'), true);
  assert.equal(dengueEnText.includes('positive'), true);
  assert.equal(dengueEnText.includes('negative'), true);
  assert.equal(dengueEnText.includes('cbc'), false);
  assert.equal(dengueEnText.includes('blood'), false);

  const bnPortfolio = getLocalizedPortfolio('bn');
  const dengueBn = bnPortfolio.work.projects.find((p) => p.id === 'dengue-ml');
  assert.ok(dengueBn);
  const dengueBnText = JSON.stringify(dengueBn);
  assert.equal(dengueBnText.includes('উপসর্গ'), true);
  assert.equal(dengueBnText.includes('পজিটিভ'), true);
  assert.equal(dengueBnText.includes('নেগেটিভ'), true);
});

test('interactive helpers format git clone, pointer spotlight, and avoid Hero duplicate titles', () => {
  assert.equal(
    buildGitCloneCommand('https://github.com/Niazul11/Hut-Bazar-OpenGL/'),
    'git clone https://github.com/Niazul11/Hut-Bazar-OpenGL.git'
  );
  assert.deepEqual(
    computePointerSpotlight(150, 200, { left: 100, top: 100, width: 200, height: 200 }),
    { xPercent: 25, yPercent: 50 }
  );
  assert.deepEqual(
    computePointerSpotlight(0, 0, { left: 0, top: 0, width: 0, height: 0 }),
    { xPercent: 50, yPercent: 50 }
  );

  const en = getLocalizedPortfolio('en');
  const focusTitles = new Set(en.hero.focusAreas.map((f) => f.title));
  for (const role of en.hero.rotatingRoles) {
    assert.equal(focusTitles.has(role), false);
  }
  assert.equal(en.hero.stats[3].staticDisplay, 'Dec 2026');
  assert.equal(getLocalizedPortfolio('bn').hero.stats[3].staticDisplay, 'ডিসে ২০২৬');
});

test('commandPalette helpers filter, wrap index, format inquiries, and compute magnetic tilt safely', () => {
  const sample = [
    { id: '1', group: 'navigate' as const, title: 'Work', subtitle: 'Projects', keywords: ['react'] },
    { id: '2', group: 'projects' as const, title: 'ThreadFlow', subtitle: 'Garment ERP', keywords: ['prisma'] },
  ];
  assert.equal(filterCommandItems(sample, '').length, 2);
  assert.deepEqual(
    filterCommandItems(sample, 'prisma').map((i) => i.id),
    ['2']
  );
  assert.equal(wrapCommandIndex(0, -1, 3), 2);
  assert.equal(wrapCommandIndex(2, 1, 3), 0);
  assert.equal(wrapCommandIndex(0, 1, 0), 0);

  const formatted = formatInquiryText(
    { name: ' Sara ', email: ' sara@example.com ', message: ' Looking to hire for React UI. ' },
    'en'
  );
  assert.equal(formatted.includes('From: Sara'), true);
  assert.equal(formatted.includes('Email: sara@example.com'), true);

  const center = computeMagneticTilt(200, 200, { left: 100, top: 100, width: 200, height: 200 }, 4);
  assert.deepEqual(center, { rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 });

  const corner = computeMagneticTilt(300, 100, { left: 100, top: 100, width: 200, height: 200 }, 4);
  assert.equal(corner.rotateX, 4);
  assert.equal(corner.rotateY, 4);

  const structuredEn = formatInquiryText(
    {
      name: 'Nabil',
      email: 'nabil@company.com',
      inquiryType: 'Web Application & UI Project',
      preferredReply: 'WhatsApp',
      includeCvBrief: true,
      message: 'Seeking frontend architecture consultation.',
    },
    'en'
  );
  assert.equal(structuredEn.includes('Inquiry Type: Web Application & UI Project'), true);
  assert.equal(structuredEn.includes('Preferred Channel: WhatsApp'), true);
  assert.equal(structuredEn.includes('Technical CV Dossier'), true);
});

test('multi-page routing helpers map paths, dynamic page titles, and internal clicks accurately', () => {
  assert.equal(PAGE_ROUTES.length, 5);
  assert.equal(parseRouteFromPathname('/'), 'home');
  assert.equal(parseRouteFromPathname('/about'), 'home');
  assert.equal(parseRouteFromPathname('/journey/'), 'journey');
  assert.equal(parseRouteFromPathname('/projects'), 'work');
  assert.equal(parseRouteFromPathname('/work'), 'work');
  assert.equal(parseRouteFromPathname('/credentials'), 'credentials');
  assert.equal(parseRouteFromPathname('/contact'), 'contact');

  assert.equal(getPathForRoute('home'), '/');
  assert.equal(getPathForRoute('work'), '/work');
  assert.equal(getPageTitle('work', 'en').includes('Projects & Research'), true);
  assert.equal(getPageTitle('contact', 'bn').includes('যোগাযোগ'), true);

  assert.equal(isSameSiteInternalNavigation('/work', false, false, false, false, 0), true);
  assert.equal(isSameSiteInternalNavigation('/work', true, false, false, false, 0), false);
  assert.equal(isSameSiteInternalNavigation('https://github.com', false, false, false, false, 0), false);
});

test('read time estimator, word-by-word splitter, and role typewriter step predictably', () => {
  const shortProject = {
    title: 'Demo',
    subtitle: 'Sub',
    summary: 'Short summary',
    problem: 'Short problem',
    solution: 'Short solution',
    architectureNote: 'Short note',
    highlights: ['One highlight'],
    challenges: ['One challenge'],
  };
  assert.equal(estimateProjectReadTimeMinutes(shortProject), 1);
  assert.equal(formatProjectReadTime(shortProject, 'en'), '1 min read');
  assert.equal(formatProjectReadTime(shortProject, 'bn'), '১ মিনিট পাঠ');
  assert.equal(estimateProjectReadTimeMinutes(PROJECTS[0]) >= 1, true);
  assert.equal(formatProjectReadTime(PROJECTS[0], 'en').endsWith('min read'), true);

  assert.deepEqual(splitWelcomeWords('  Hello,  welcome to my portfolio. '), [
    'Hello,',
    'welcome',
    'to',
    'my',
    'portfolio.',
  ]);

  const phrases = ['Full-Stack Developer', 'Frontend Developer'];
  const typing = stepTypewriterState({ phraseIndex: 0, charCount: 4, isDeleting: false }, phrases);
  assert.deepEqual(typing.next, { phraseIndex: 0, charCount: 5, isDeleting: false });

  const reachedEnd = stepTypewriterState(
    { phraseIndex: 0, charCount: phrases[0].length, isDeleting: false },
    phrases
  );
  assert.equal(reachedEnd.next.isDeleting, true);

  const deletedToZero = stepTypewriterState({ phraseIndex: 0, charCount: 0, isDeleting: true }, phrases);
  assert.deepEqual(deletedToZero.next, { phraseIndex: 1, charCount: 0, isDeleting: false });
});

