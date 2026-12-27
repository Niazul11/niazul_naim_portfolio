import { useEffect, useState } from 'react';
import { CONTENT, LINKS, type Language } from './content';
import { PatientDots } from './PatientDots';
import { sectionForPath } from './sections';

const LANGUAGE_KEY = 'portfolio-language';

function getSavedLanguage(): Language {
  try {
    return localStorage.getItem(LANGUAGE_KEY) === 'bn' ? 'bn' : 'en';
  } catch {
    return 'en';
  }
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
  const text = CONTENT[language];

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

  return (
    <>
      <a className="skip" href="#main">
        {text.skip}
      </a>

      <header className="top">
        <nav>
          <a href="#work">{text.nav.work}</a>
          <a href="#about">{text.nav.about}</a>
          <a href="#contact">{text.nav.contact}</a>
          <a href={LINKS.cv} target="_blank" rel="noreferrer">
            {text.nav.cv}
          </a>
        </nav>
        <button
          type="button"
          className="language"
          lang={language === 'en' ? 'bn' : 'en'}
          onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
        >
          {text.switchTo}
        </button>
      </header>

      <main id="main">
        <section className="hero">
          <h1>{text.hero.name}</h1>
          <p className="intro">{text.hero.intro}</p>
          <p className="links">
            <a href={LINKS.github}>GitHub</a>
            <a href={LINKS.linkedin}>LinkedIn</a>
            <a href={`mailto:${LINKS.email}`}>{text.hero.email}</a>
          </p>

          <div className="study-intro">
            <h2>{text.study.heading}</h2>
            <p>{text.study.intro}</p>
          </div>
          <PatientDots text={text.study} language={language} />
          <div className="study-notes">
            <p>{text.study.result}</p>
            <div>
              <p className="quiet">{text.study.caution}</p>
              <p className="links">
                <a href={LINKS.studySite}>{text.study.links.site}</a>
                <a href={LINKS.studyCode}>{text.study.links.code}</a>
                <a href={LINKS.studyData}>{text.study.links.data}</a>
              </p>
            </div>
          </div>
        </section>

        <section id="work">
          <h2>{text.work.heading}</h2>
          {text.work.main.map((project) => (
            <article className="project" key={project.id}>
              <a className="project-image" href={project.live} tabIndex={-1} aria-hidden="true">
                <img src={project.image} alt={project.imageAlt} width={1280} height={720} loading="lazy" />
              </a>
              <div>
                <h3>{project.name}</h3>
                <p>{project.about}</p>
                <h4>{text.work.hard}</h4>
                <p>{project.hard}</p>
                <p className="quiet">{project.stack}</p>
                <p className="links">
                  <a href={project.live}>{text.work.live}</a>
                  <a href={project.code}>{text.work.code}</a>
                </p>
              </div>
            </article>
          ))}
          <ul className="more">
            {text.work.more.map((project) => (
              <li key={project.name}>
                <h3>{project.name}</h3>
                <p>{project.about}</p>
                <p className="links">
                  {project.live && <a href={project.live}>{text.work.live}</a>}
                  <a href={project.code}>{text.work.code}</a>
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section id="about">
          <h2>{text.about.heading}</h2>
          <div className="about">
            <img src="/assets/profile/portrait.jpg" alt={text.about.photoAlt} width={720} height={871} loading="lazy" />
            <div>
              <p className="lead">{text.about.text}</p>

              <h3>{text.about.skills.heading}</h3>
              <dl>
                {text.about.skills.items.map((skill) => (
                  <div key={skill.name}>
                    <dt>{skill.name}</dt>
                    <dd>{skill.where}</dd>
                  </div>
                ))}
              </dl>

              <h3>{text.about.education.heading}</h3>
              <dl>
                {text.about.education.items.map((item) => (
                  <div key={item.name}>
                    <dt>{item.name}</dt>
                    <dd>
                      {item.place}
                      <br />
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>

              <h3>{text.about.certificates.heading}</h3>
              <dl>
                {text.about.certificates.items.map((item) => (
                  <div key={item.name}>
                    <dt>{item.file ? <a href={item.file}>{item.name}</a> : item.name}</dt>
                    <dd>{item.by}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="contact">
          <h2>{text.contact.heading}</h2>
          <p className="lead">{text.contact.text}</p>
          <a className="email" href={`mailto:${LINKS.email}`}>
            {LINKS.email}
          </a>
          <div className="actions">
            <CopyEmail label={text.contact.copy} done={text.contact.copied} />
            <a className="button" href={LINKS.cv} download>
              {text.contact.cv}
            </a>
          </div>
          <p className="links">
            <a href={LINKS.whatsapp}>WhatsApp</a>
            <a href={LINKS.linkedin}>LinkedIn</a>
            <a href={LINKS.github}>GitHub</a>
            <a href={`tel:${LINKS.phone.replace(/[^+\d]/g, '')}`}>{LINKS.phone}</a>
          </p>
        </section>
      </main>
    </>
  );
}
