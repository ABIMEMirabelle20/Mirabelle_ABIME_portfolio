import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import projects from '../data/projects';
import { useLanguage } from '../i18n/LanguageContext';
import './Projects.css';

// Exposition de projets : une archive (l'index), une zone d'aperçu qui change
// à chaque sélection, des fenêtres superposées avec la vraie capture, et une
// cartel de musée avec le texte. Tous les projets ont la même importance.
// Sur mobile (<= 960 px) : l'archive devient une bande horizontale et les
// projets défilent au doigt, un par un.
const CAROUSEL_QUERY = '(max-width: 960px)';

const pad = (value) => String(value).padStart(2, '0');
const isDev = (project) => project.status === 'development';

function useIsCarousel() {
  return useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia(CAROUSEL_QUERY);
      query.addEventListener('change', notify);
      return () => query.removeEventListener('change', notify);
    },
    () => window.matchMedia(CAROUSEL_QUERY).matches,
    () => false
  );
}

// "Numera : jeu de devinette" -> nom court en grand, précision en petit.
function splitTitle(title) {
  const [name, ...rest] = title.split(' : ');
  return { name, kicker: rest.join(' : ') };
}

function Fact({ label, children }) {
  if (!children) return null;
  return (
    <div className="plaque__fact">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

// Identité "en développement" : un point qui pulse, un curseur qui clignote
// et une ligne indéterminée qui avance sans fin (aucun pourcentage).
function DevStatus({ copy }) {
  return (
    <div className="dev">
      <p className="dev__row">
        <span className="dev__dot" aria-hidden="true" />
        <span className="dev__label">{copy.devLabel}</span>
      </p>
      <span className="dev__track" aria-hidden="true">
        <i />
      </span>
      <p className="dev__note">{copy.devNote}</p>
    </div>
  );
}

// Fenêtres superposées : deux fenêtres vides derrière, la vraie capture devant.
function Windows({ project, name, copy }) {
  const dev = isDev(project);

  return (
    <div className={`windows ${dev ? 'windows--dev' : ''}`}>
      <div className="win win--back2" aria-hidden="true">
        <div className="win__bar"><i /><i /><i /></div>
      </div>
      <div className="win win--back1" aria-hidden="true">
        <div className="win__bar"><i /><i /><i /></div>
      </div>

      <div className={`win win--front ${dev ? 'win--dev' : ''}`}>
        <div className="win__bar"><i /><i /><i /></div>
        <div className="win__body">
          {project.image ? (
            <img src={project.image} alt={copy.previewAlt(name)} loading="lazy" decoding="async" />
          ) : (
            <div className="win__placeholder">
              <span>{name}</span>
              <small>{copy.previewSoon}</small>
            </div>
          )}
          {dev && <span className="win__scan" aria-hidden="true" />}
        </div>
      </div>
    </div>
  );
}

function Exhibit({ project, index, total, copy, lang }) {
  const { name } = splitTitle(project.title);
  const dev = isDev(project);
  const category = project.category[lang];

  return (
    <article className={`exhibit band band--${project.theme}`}>
      <p className="exhibit__fig">
        <span>{copy.figure} {pad(index + 1)}</span>
        <span>/ {pad(total)}</span>
      </p>

      <div className="exhibit__windows">
        <Windows project={project} name={name} copy={copy} />
      </div>
      <p className="exhibit__caption">{name} · {category}</p>

      <aside className="plaque">
        <div className="plaque__head">
          <p className="plaque__cat">
            {category}
            {!dev && project.year ? ` · ${project.year}` : ''}
          </p>
          <h3 className="plaque__title">{name}</h3>
          <p className="plaque__tagline">{project.tagline[lang]}</p>
          {dev && <DevStatus copy={copy} />}
        </div>

        <div className="plaque__body">
          <p className="plaque__text">{project.description[lang]}</p>
          <dl className="plaque__facts">
            <Fact label={copy.problem}>{project.problem?.[lang]}</Fact>
            <Fact label={copy.role}>{project.role?.[lang]}</Fact>
            <Fact label={copy.result}>{project.result?.[lang]}</Fact>
          </dl>

          <ul className="plaque__stack" aria-label={copy.stack}>
            {project.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>

          <div className="plaque__links">
            {project.demo && (
              <a className="btn btn--solid" href={project.demo} target="_blank" rel="noreferrer noopener" aria-label={copy.demoLabel(name)}>
                {copy.demo} <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.github && (
              <a className="btn btn--line" href={project.github} target="_blank" rel="noreferrer noopener" aria-label={copy.codeLabel(name)}>
                {copy.code}
              </a>
            )}
          </div>
        </div>
      </aside>
    </article>
  );
}

export default function Projects() {
  const { t, lang } = useLanguage();
  const copy = t.projectsSection;
  const total = projects.length;
  const isCarousel = useIsCarousel();

  const archiveRef = useRef(null);
  const tabRefs = useRef([]);
  const trackRef = useRef(null);
  const itemRefs = useRef([]);
  const [selected, setSelected] = useState(0); // ordinateur : projet affiché
  const [active, setActive] = useState(0); // mobile : projet devant
  const [hasScrolled, setHasScrolled] = useState(false);

  const current = isCarousel ? active : selected;

  const scrollToProject = useCallback((index) => {
    const track = trackRef.current;
    const item = itemRefs.current[index];
    if (!track || !item) return;
    const edge = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left: item.offsetLeft - edge, behavior: reduce ? 'auto' : 'smooth' });
  }, []);

  const choose = useCallback(
    (index) => {
      const next = Math.max(0, Math.min(total - 1, index));
      if (isCarousel) scrollToProject(next);
      else setSelected(next);
    },
    [isCarousel, scrollToProject, total]
  );

  // Clavier dans l'archive : flèches, début et fin.
  const onArchiveKey = (event) => {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next = null;
    if (event.key in keys) next = current + keys[event.key];
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = total - 1;
    if (next === null) return;
    event.preventDefault();
    const index = Math.max(0, Math.min(total - 1, next));
    choose(index);
    tabRefs.current[index]?.focus();
  };

  // Profondeur : la zone d'aperçu suit doucement la souris (ordinateur seulement).
  const onPointerMove = (event) => {
    if (event.pointerType !== 'mouse') return;
    const stage = event.currentTarget;
    const rect = stage.getBoundingClientRect();
    stage.style.setProperty('--px', (((event.clientX - rect.left) / rect.width) * 2 - 1).toFixed(3));
    stage.style.setProperty('--py', (((event.clientY - rect.top) / rect.height) * 2 - 1).toFixed(3));
  };
  const onPointerLeave = (event) => {
    event.currentTarget.style.setProperty('--px', '0');
    event.currentTarget.style.setProperty('--py', '0');
  };

  // Mobile : quel projet est devant, selon le défilement.
  const update = useCallback(() => {
    const track = trackRef.current;
    const items = itemRefs.current.filter(Boolean);
    if (!track || items.length === 0) return;

    const edge = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    let best = 0;
    let bestDistance = Infinity;
    items.forEach((item, index) => {
      const distance = Math.abs(item.offsetLeft - track.scrollLeft - edge);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = index;
      }
    });
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    setActive(atEnd ? items.length - 1 : best);
    if (track.scrollLeft > 12) setHasScrolled(true);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!isCarousel || !track) return undefined;

    let frame = 0;
    const schedule = () => {
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          update();
        });
      }
    };
    schedule();
    track.addEventListener('scroll', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener('scroll', schedule);
    };
  }, [isCarousel, update]);

  // Mobile : la bande d'index suit le projet devant.
  useEffect(() => {
    const strip = archiveRef.current;
    const tab = tabRefs.current[active];
    if (!isCarousel || !strip || !tab) return;
    strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
  }, [active, isCarousel]);

  const selectedProject = projects[selected];

  return (
    <section id="projects" className="section projects band">
      <div className="container">
        <header className="projects__head">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2>{copy.title}</h2>
          <p className="lead">{total ? copy.lead : copy.empty}</p>
        </header>

        {total > 0 && (
          <>
            <div className="projects__controls">
              <p className="projects__counter" aria-live="polite">
                <span className="projects__current" key={active}>{pad(active + 1)}</span>
                <span className="projects__total"> / {pad(total)}</span>
              </p>
              <div className="projects__progress" aria-hidden="true">
                <span style={{ transform: `scaleX(${(active + 1) / total})` }} />
              </div>
            </div>

            <div className="observatory">
              {/* Archive : l'index de tous les projets. */}
              <div
                className="archive"
                ref={archiveRef}
                role="tablist"
                aria-orientation={isCarousel ? 'horizontal' : 'vertical'}
                aria-label={copy.archiveLabel}
                onKeyDown={onArchiveKey}
              >
                <p className="archive__head">
                  <span>{copy.archive}</span>
                  <span>{pad(total)}</span>
                </p>
                {projects.map((project, index) => {
                  const { name } = splitTitle(project.title);
                  const selectedTab = index === current;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      role="tab"
                      id={`tab-${project.id}`}
                      aria-selected={selectedTab}
                      aria-controls="exhibit-panel"
                      tabIndex={selectedTab ? 0 : -1}
                      className="archive__item"
                      ref={(node) => {
                        tabRefs.current[index] = node;
                      }}
                      onClick={() => choose(index)}
                    >
                      <span className="archive__num">{pad(index + 1)}</span>
                      <span className="archive__name">{splitTitle(project.title).name}</span>
                      <span className="archive__meta">
                        <span className="archive__cat">{project.category[lang]}</span>
                        {isDev(project) ? (
                          <span className="archive__dev">
                            <i aria-hidden="true" />
                            <span>{copy.devLabel}</span>
                          </span>
                        ) : (
                          <span className="archive__year">{project.year}</span>
                        )}
                      </span>
                      <span className="visually-hidden">{isDev(project) ? `, ${copy.devLabel}` : ''}</span>
                    </button>
                  );
                })}
              </div>

              {isCarousel ? (
                <div className="stage-wrap">
                  <p className={`projects__hint ${hasScrolled ? 'is-gone' : ''}`} aria-hidden="true">
                    {copy.swipe} <span>→</span>
                  </p>
                  <ul
                    className="track"
                    id="exhibit-panel"
                    ref={trackRef}
                    tabIndex={0}
                    role="region"
                    aria-roledescription="carousel"
                    aria-label={copy.carousel}
                  >
                    {projects.map((project, index) => (
                      <li
                        key={project.id}
                        ref={(node) => {
                          itemRefs.current[index] = node;
                        }}
                        className="track__item"
                        role="group"
                        aria-roledescription="slide"
                        aria-label={copy.slide(index + 1, total)}
                      >
                        <Exhibit project={project} index={index} total={total} copy={copy} lang={lang} />
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div
                  className="stage"
                  id="exhibit-panel"
                  role="tabpanel"
                  aria-labelledby={`tab-${selectedProject.id}`}
                  onPointerMove={onPointerMove}
                  onPointerLeave={onPointerLeave}
                >
                  <Exhibit key={selectedProject.id} project={selectedProject} index={selected} total={total} copy={copy} lang={lang} />
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}