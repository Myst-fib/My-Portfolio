import { FiMapPin, FiBook, FiBriefcase, FiGlobe, FiCheckSquare, FiGrid, FiFileText } from 'react-icons/fi';
import './About.css';

const SKILLS = [
  {
    label: 'React',
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  {
    label: 'JavaScript',
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  },
  {
    label: 'HTML5',
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  },
  {
    label: 'CSS3',
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  },
  {
    label: 'Figma',
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
  },
  {
    label: 'Tailwind',
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
  },
  { label: 'Testmo', icon: <FiCheckSquare aria-hidden="true" /> },
  { label: 'Excel', icon: <FiGrid aria-hidden="true" /> },
  { label: 'Word', icon: <FiFileText aria-hidden="true" /> },
  {
    label: 'Git',
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  },
  {
    label: 'GitHub',
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
  },
  {
    label: 'Vercel',
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg',
  },
];



const INFO_CARDS = [
  {
    icon: <FiMapPin aria-hidden="true" />,
    label: 'Location',
    value: 'Cebu City, Philippines',
    sub: 'Open to remote work worldwide',
  },
  {
    icon: <FiBook aria-hidden="true" />,
    label: 'Education',
    value: 'BS Information Technology',
    sub: '4th Year · Expected Graduation 2027',
  },
  {
    icon: <FiBriefcase aria-hidden="true" />,
    label: 'Status',
    value: 'QA Tester · Frontend Developer',
    sub: 'Open to internships',
  },
  {
    icon: <FiGlobe aria-hidden="true" />,
    label: 'Languages',
    value: 'Filipino · English',
    sub: 'Professional proficiency in both',
  },
];

function About() {
  return (
    <section id="about" className="about">
      <div className="about__glow" aria-hidden="true" />

      <div className="container about__inner">

        {/* ── Top: bio + quick info ── */}
        <div className="about__top">

          {/* Left — Header + bio */}
          <div className="about__header">
            <span className="about__eyebrow">About me</span>
            <h2 className="about__title">
              <span className="about__anim">Tester</span> by habit,<br />
              developer by <span className="about__anim">skill</span>.
            </h2>
            <p className="about__bio">
              A 4th Year BS Information Technology student who tests software and builds it. I write test
              plans and test cases, report bugs with clear evidence, and trace every result back to a
              requirement. As a React developer, I also know how features are built, and where they tend to break.
              <br /><br />
              Currently looking for QA and frontend internship opportunities where I can keep growing on both sides.
            </p>
          </div>

          {/* Right — Info Cards */}
          <div className="about__right">
            <h3 className="about__block-title">
              <span className="about__block-line" aria-hidden="true" />
              Quick Info
            </h3>
            <div className="about__cards">
              {INFO_CARDS.map((card) => (
                <div className="about__card" key={card.label}>
                  <div className="about__card-icon">{card.icon}</div>
                  <div className="about__card-body">
                    <span className="about__card-label">{card.label}</span>
                    <strong className="about__card-value">{card.value}</strong>
                    <span className="about__card-sub">{card.sub}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ── Bottom: tech stack + stats ── */}
        <div className="about__bottom">

          {/* Skills grid */}
          <div>
            <h3 className="about__block-title">
              <span className="about__block-line" aria-hidden="true" />
              Tech Stack
            </h3>
            <div className="about__skills">
              {SKILLS.map((skill) => (
                <div className="about__skill" key={skill.label}>
                  <div className="about__skill-icon">
                    {skill.icon ? (
                      skill.icon
                    ) : (
                      <img src={skill.img} alt={skill.label} loading="lazy" />
                    )}
                  </div>
                  <span className="about__skill-label">{skill.label}</span>
                </div>
              ))}
            </div>
          </div>


        </div>

      </div>
    </section>
  );
}

export default About;