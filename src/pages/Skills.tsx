import { useRevealBars } from '../hooks/useRevealBars';

const SKILLS = [
  {
    icon: '</>',
    name: 'HTML',
    description:
      'Semantic structure, forms, tables, links, images and clean page architecture.',
    level: 75,
  },
  {
    icon: '#_',
    name: 'CSS',
    description: 'Responsive layouts, Flexbox, Grid, selectors, states, effects and UI styling.',
    level: 70,
  },
  {
    icon: 'Py',
    name: 'PYTHON',
    description:
      'Programming fundamentals, logic, conditionals and a growing automation foundation.',
    level: 50,
  },
  {
    icon: '$_',
    name: 'LINUX',
    description: 'CLI, files, permissions, users, pipes, grep and practical Linux workflows.',
    level: 65,
  },
];

export function Skills() {
  useRevealBars();

  return (
    <main className="page min-h-screen pt-[150px]">
      <div className="wrap">
        <div className="page-head mb-[50px]">
          <div className="section-kicker mb-2 font-mono text-[.68rem] font-bold tracking-[2px] text-neon">
            02 // CAPABILITIES
          </div>
          <h2 className="mb-10 text-[clamp(2rem,5vw,3.4rem)] tracking-[-2px]">SKILL_MATRIX</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 min-[500px]:grid-cols-2 md:grid-cols-4">
          {SKILLS.map((skill) => (
            <div
              key={skill.name}
              className="border border-line bg-[linear-gradient(145deg,rgba(0,234,255,.035),transparent)] p-6 transition-all duration-[250ms] ease-hud hover:-translate-y-1.5 hover:border-cyan hover:shadow-[0_10px_35px_rgba(0,234,255,.08)]"
            >
              <div className="icon mb-[18px] font-mono text-[1.8rem] font-black text-cyan">
                {skill.icon}
              </div>
              <h3 className="mb-2.5">{skill.name}</h3>
              <p className="text-[.76rem] leading-[1.7] text-muted">{skill.description}</p>
              <div className="meter mt-5 h-[3px] overflow-hidden bg-[#102329]">
                <i
                  data-width={`${skill.level}%`}
                  className="block h-full w-0 bg-gradient-to-r from-cyan to-neon transition-[width] duration-[1400ms] ease-hud"
                />
              </div>
            </div>
          ))}
        </div>
        <div className="card relative mt-[22px] border border-line bg-panel p-7 shadow-glow before:absolute before:-top-px before:left-[25px] before:h-0.5 before:w-[35px] before:bg-cyan before:content-['']">
          <div className="section-kicker mb-2 font-mono text-[.68rem] font-bold tracking-[2px] text-neon">
            LANGUAGE MODULE
          </div>
          <h3>ENGLISH</h3>
          <p className="muted text-[.8rem] text-muted">
            Vocabulary, grammar, listening, speaking and technical English — actively developing.
          </p>
          <div className="lang m-[22px_0] grid grid-cols-[1fr_auto] items-center gap-2.5">
            <strong className="text-[.85rem]">English</strong>
            <span className="font-mono text-[.65rem] font-bold text-neon">
              LEARNING / DEVELOPING
            </span>
            <div className="langbar col-[1/-1] h-[5px] bg-[#102329]">
              <i
                data-width="55%"
                className="block h-full w-0 bg-gradient-to-r from-accent to-cyan transition-[width] duration-[1400ms]"
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
