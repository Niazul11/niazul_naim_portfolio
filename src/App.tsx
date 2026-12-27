import { useEffect, useState, type ReactNode } from 'react';
import { CONTENT, LINKS, type Language } from './content';
import { PatientDots } from './PatientDots';
import { sectionForPath, type SectionId } from './sections';

const LANGUAGE_KEY = 'portfolio-language';

// Every part of the page has its own colour, and the side panel takes the colour of the part on screen
const SECTIONS: { id: SectionId; tone: string }[] = [
  { id: 'work', tone: 'green' },
  { id: 'techpulse', tone: 'indigo' },
  { id: 'study', tone: 'red' },
  { id: 'more', tone: 'paper' },
  { id: 'about', tone: 'paper' },
  { id: 'contact', tone: 'blue' },
];

function toneOf(id: SectionId): string {
  return `tone-${SECTIONS.find((section) => section.id === id)?.tone}`;
}

function getSavedLanguage(): Language {
  try {
    return localStorage.getItem(LANGUAGE_KEY) === 'bn' ? 'bn' : 'en';
  } catch {
    return 'en';
  }
}

// The section that crosses the middle of the screen
function useCurrentSection(): SectionId {
  const [current, setCurrent] = useState<SectionId>('work');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((e) => e.isIntersecting);
        if (entry) setCurrent(entry.target.id as SectionId);
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );
    for (const { id } of SECTIONS) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return current;
}

function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  return (
    <section id={id} className={toneOf(id)}>
      {children}
    </section>
  );
}

function CopyEmail({ label, done }: { label: string; done: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${LINKS.email}`;
    }
  };

  return (
    <button type="button" className="button" onClick={copy}>
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getSavedLanguage);
  const current = useCurrentSection();
  const text = CONTENT[language];
  const [threadflow, techpulse] = text.work.main;

  const menu: { id: SectionId; name: string }[] = [
    { id: 'work', name: threadflow.name },
    { id: 'techpulse', name: techpulse.name },
    { id: 'study', name: text.nav.study },
    { id: 'more', name: text.nav.more },
    { id: 'about', name: text.nav.about },
    { id: 'contact', name: text.nav.contact },
  ];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = text.title;
    try {
      localStorage.setItem(LANGUAGE_KEY, language);
    } catch {
      // The page works without saving the choice
    }
  }, [language, text.title]);

  useEffect(() => {
    const section = sectionForPath(window.location.pathname);
    if (!section) return;
    const jump = () => document.getElementById(section)?.scrollIntoView({ behavior: 'instant' });
    jump();
    // Once more when the typeface has loaded, because it changes the line breaks
    document.fonts.ready.then(jump);
  }, []);

  const project = (item: typeof threadflow) => (
    <>
      <h2>{item.name}</h2>
      <div className="columns">
        <div>
          <p className="lead">{item.about}</p>
          <p className="actions">
            <a className="button is-main" href={item.live}>
              {text.work.live}
            </a>
            <a className="button" href={item.code}>
              {text.work.code}
            </a>
          </p>
        </div>
        <div>
          <h3>{text.work.hard}</h3>
          <p>{item.hard}</p>
          <p className="quiet">{item.stack}</p>
        </div>
      </div>
      <a className="screen" href={item.live} tabIndex={-1} aria-hidden="true">
        <img src={item.image} alt={item.imageAlt} width={1280} height={720} />
      </a>
    </>
  );

  return (
    <>
      <a className="skip" href="#main">
        {text.skip}
      </a>

      <header className={`panel ${toneOf(current)}`}>
        <img className="photo" src="/assets/profile/portrait.jpg" alt={text.about.photoAlt} width={720} height={880} />
        <div className="who">
          <h1>{text.hero.name}</h1>
          <p>{text.hero.intro}</p>
        </div>
        <nav aria-label={text.nav.label}>
          {menu.map((item) => (
            <a key={item.id} href={`#${item.id}`} aria-current={current === item.id ? 'true' : undefined}>
              {item.name}
            </a>
          ))}
        </nav>
        <p className="links">
          <a href={LINKS.cv} target="_blank" rel="noreferrer">
            {text.nav.cv}
          </a>
          <a href={LINKS.github}>GitHub</a>
          <a href={LINKS.linkedin}>LinkedIn</a>
          <button
            type="button"
            lang={language === 'en' ? 'bn' : 'en'}
            onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
          >
            {text.switchTo}
          </button>
        </p>
      </header>

      <main id="main">
        <Section id="work">{project(threadflow)}</Section>
        <Section id="techpulse">{project(techpulse)}</Section>

        <Section id="study">
          <h2 className="is-question">{text.study.heading}</h2>
          <p className="lead">{text.study.intro}</p>
          <PatientDots text={text.study} language={language} />
          <div className="columns">
            <p>{text.study.result}</p>
            <div>
              <p className="quiet">{text.study.caution}</p>
              <p className="actions">
                <a className="button is-main" href={LINKS.studySite}>
                  {text.study.links.site}
                </a>
                <a className="button" href={LINKS.studyCode}>
                  {text.study.links.code}
                </a>
                <a className="button" href={LINKS.studyData}>
                  {text.study.links.data}
                </a>
              </p>
            </div>
          </div>
        </Section>

        <Section id="more">
          <h2>{text.work.moreHeading}</h2>
          <ul className="more">
            {text.work.more.map((item) => (
              <li key={item.name}>
                <img src={item.image} alt="" width={1280} height={720} loading="lazy" />
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.about}</p>
                  <p className="links">
                    {item.live && <a href={item.live}>{text.work.live}</a>}
                    <a href={item.code}>{text.work.code}</a>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="about">
          <h2>{text.about.heading}</h2>
          <p className="lead">{text.about.text}</p>

          <div className="facts">
            <div>
              <h3>{text.about.education.heading}</h3>
              <ul>
                {text.about.education.items.map((item) => (
                  <li key={item.name}>
                    <strong>{item.name}</strong>
                    <span>{item.place}</span>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>{text.about.certificates.heading}</h3>
              <ul>
                {text.about.certificates.items.map((item) => (
                  <li key={item.name}>
                    <strong>{item.file ? <a href={item.file}>{item.name}</a> : item.name}</strong>
                    <span>{item.by}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="skills">
              <h3>{text.about.skills.heading}</h3>
              <ul>
                {text.about.skills.items.map((skill) => (
                  <li key={skill.name}>
                    <strong>{skill.name}</strong>
                    <span>{skill.where}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="contact">
          <h2>{text.contact.heading}</h2>
          <p className="lead">{text.contact.text}</p>
          <a className="email" href={`mailto:${LINKS.email}`}>
            {LINKS.email}
          </a>
          <p className="actions">
            <CopyEmail label={text.contact.copy} done={text.contact.copied} />
            <a className="button" href={LINKS.cv} download>
              {text.contact.cv}
            </a>
            <a className="button" href={LINKS.whatsapp}>
              WhatsApp
            </a>
          </p>
          <p>
            <a href={`tel:${LINKS.phone.replace(/[^+\d]/g, '')}`}>{LINKS.phone}</a>
          </p>
        </Section>
      </main>
    </>
  );
}
