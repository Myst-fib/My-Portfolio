import { FiExternalLink, FiGithub, FiLayers, FiDatabase, FiCheckSquare } from 'react-icons/fi';
import './Works.css';

const WORKS = [
  {
    id: 'logpoint-qa',
    index: '01',
    role: 'QA Tester',
    title: 'LogPoint QA Portfolio',
    tagline: 'Software that holds up under real use.',
    description:
      'A manual testing portfolio for a visitor log system: a test plan, 68 test cases, a traceability matrix that links requirements to tests, and 6 bug reports with steps, expected vs. actual results, and screenshots.',
    tags: ['Manual Testing', 'Test Cases', 'Bug Reports', 'Traceability'],
    icon: <FiCheckSquare aria-hidden="true" />,
    codeUrl: 'https://github.com/Myst-fib/logpoint-qa-portfolio',
    liveUrl: 'https://github.com/Myst-fib/logpoint-qa-portfolio/tree/main/7-test-summary',
    liveLabel: 'Report',
  },
  {
    id: 'launchup-enhanced',
    index: '02',
    role: 'Frontend Developer',
    title: 'LaunchUp Enhanced',
    tagline: 'Know your startup\'s real readiness.',
    description:
      'An AI-powered startup readiness evaluation system that reduces hallucinations with a retrieval-augmented generation pipeline, corrects leniency bias in scoring, and accepts handwritten and photographed documents through OCR intake.',
    tags: ['AI', 'RAG', 'OCR', 'Web App'],
    icon: <FiLayers aria-hidden="true" />,
    codeUrl: 'https://github.com/johannn07/launchup.git', 
    liveUrl: 'https://launchup-enhanced.vercel.app',
  },
  {
    id: 'logpoint',
    index: '03',
    role: 'Full Stack Developer',
    title: 'LogPoint',
    tagline: 'Smarter visitor management.',
    description:
      'A digital logbook application that replaces paper-based visitor logs with a secure, searchable, and organized system — eliminating errors, data loss, and manual overhead. Also tested end to end, with 68 test cases and 6 bugs reported.',
    tags: ['Full Stack', 'Spring Boot', 'MySQL', 'Dashboard'],
    icon: <FiDatabase aria-hidden="true" />,
    codeUrl: 'https://github.com/Myst-fib/IT342-Cantero-LogPoint.git',
    liveUrl: 'https://logpoint-frontend.onrender.com/',
  },
];

function Works() {
  return (
    <section id="works" className="works">
      <div className="works__glow" aria-hidden="true" />

      <div className="container works__inner">

        {/* ── Header ── */}
        <div className="works__header">
          <span className="works__eyebrow">Selected Works</span>
          <h2 className="works__title">
            Things I've <span className="works__anim">built</span> and tested.
          </h2>
          <p className="works__subtitle">
            Products I've built, and the testing work that shows they hold up.
          </p>
        </div>

        {/* ── Vertical card grid ── */}
        <div className="works__grid">
          {WORKS.map((work) => (
            <article className="works__card" key={work.id}>

              {/* Top meta row */}
              <div className="works__card-meta">
                <span className="works__card-index">{work.index}</span>
                <span className="works__card-role">{work.role}</span>
              </div>

              {/* Divider */}
              <div className="works__card-divider" aria-hidden="true" />

              {/* Icon + title block */}
              <div className="works__card-head">
                <div className="works__card-icon">{work.icon}</div>
                <div>
                  <h3 className="works__card-title">{work.title}</h3>
                  <p className="works__card-tagline">{work.tagline}</p>
                </div>
              </div>

              {/* Description */}
              <p className="works__card-desc">{work.description}</p>

              {/* Tags */}
              <div className="works__tags">
                {work.tags.map((tag) => (
                  <span className="works__tag" key={tag}>{tag}</span>
                ))}
              </div>

              {/* Actions */}
              <div className="works__card-actions">
                <a
                  href={work.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="works__btn works__btn--ghost"
                  aria-label={`View ${work.title} source code on GitHub`}
                >
                  <FiGithub />
                  <span>Code</span>
                </a>
                <a
                  href={work.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="works__btn works__btn--primary"
                  aria-label={`${work.liveLabel || 'View'} ${work.title}`}
                >
                  <FiExternalLink />
                  <span>{work.liveLabel || 'View'}</span>
                </a>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Works;