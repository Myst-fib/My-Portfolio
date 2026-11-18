import { FiCheckSquare, FiCode, FiMonitor } from 'react-icons/fi';
import './Services.css';

const SERVICES = [
  {
    id: 'qa',
    index: '01',
    icon: <FiCheckSquare aria-hidden="true" />,
    title: 'Manual QA Testing',
    summary: 'Software that holds up under real use.',
    description:
      'I turn requirements into test plans and test cases, run them, and report defects with clear steps, expected and actual results, and screenshots. Every finding links back to a requirement.',
    deliverables: ['Test Planning', 'Test Case Design', 'Bug Reporting', 'Requirements Traceability'],
  },
  {
    id: 'frontend',
    index: '02',
    icon: <FiCode aria-hidden="true" />,
    title: 'Frontend Development',
    summary: 'Designs turned into real code.',
    description:
      'I build responsive, accessible interfaces using React, JavaScript, HTML, and CSS. I focus on writing clean, maintainable code that accurately translates design into working components.',
    deliverables: ['React Components', 'Responsive Layouts', 'CSS Animations', 'Clean Codebase'],
  },
  {
    id: 'responsive',
    index: '03',
    icon: <FiMonitor aria-hidden="true" />,
    title: 'Responsive Web Design',
    summary: 'Works on every screen size.',
    description:
      'I make sure every project looks and works well across devices — mobile, tablet, and desktop. Fluid layouts and proper breakpoints are standard in every build.',
    deliverables: ['Mobile-first Layout', 'Fluid Grids', 'Breakpoint Design', 'Consistent Spacing'],
  },
];

function Services() {
  return (
    <section id="services" className="services">
      <div className="services__glow" aria-hidden="true" />

      <div className="container services__inner">

        {/* ── Header ── */}
        <div className="services__header">
          <span className="services__eyebrow">Services</span>
          <h2 className="services__title">
            What I can <span className="services__anim">do for you</span>.
          </h2>
          <p className="services__subtitle">
            Student-built, but seriously considered. Every service reflects real skills
            practiced through coursework and personal projects.
          </p>
        </div>

        {/* ── Cards ── */}
        <div className="services__grid">
          {SERVICES.map((svc) => (
            <article className="services__card" key={svc.id}>

              {/* Index */}
              <span className="services__card-index">{svc.index}</span>

              {/* Icon */}
              <div className="services__card-icon">{svc.icon}</div>

              {/* Title + summary */}
              <h3 className="services__card-title">{svc.title}</h3>
              <p className="services__card-summary">{svc.summary}</p>

              {/* Divider */}
              <div className="services__card-divider" aria-hidden="true" />

              {/* Description */}
              <p className="services__card-desc">{svc.description}</p>

              {/* Deliverables */}
              <ul className="services__deliverables" aria-label="What's included">
                {svc.deliverables.map((item) => (
                  <li className="services__deliverable" key={item}>
                    <span className="services__deliverable-dot" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;