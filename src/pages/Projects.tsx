const PROJECTS = [
  {
    num: 'PROJECT_001',
    title: 'LONG-RUN STOPWATCH',
    description:
      'A web stopwatch concept designed for long-running timing sessions with a custom interface.',
    tags: ['HTML', 'CSS', 'JAVASCRIPT'],
  },
  {
    num: 'PROJECT_002',
    title: 'LINUX LAB',
    description:
      'A personal collection of Linux command-line practice, notes, experiments and system-learning exercises.',
    tags: ['LINUX', 'BASH', 'CLI'],
  },
  {
    num: 'PROJECT_003',
    title: 'PORTFOLIO v3',
    description:
      'A multi-page cyber dashboard with shared CSS, JavaScript interactions, animated identity and responsive UI.',
    tags: ['HTML', 'CSS', 'JS'],
  },
];

export function Projects() {
  return (
    <main className="page min-h-screen pt-[150px]">
      <div className="wrap">
        <div className="page-head mb-[50px]">
          <div className="section-kicker mb-2 font-mono text-[.68rem] font-bold tracking-[2px] text-neon">
            03 // BUILD LOG
          </div>
          <h2 className="mb-10 text-[clamp(2rem,5vw,3.4rem)] tracking-[-2px]">PROJECTS</h2>
        </div>
        <div className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.num}
              className="min-h-[230px] border border-line bg-panel p-[25px] transition-all duration-[250ms] ease-hud hover:-translate-y-[5px] hover:border-cyan"
            >
              <div className="num font-mono text-[.62rem] font-bold text-neon">{project.num}</div>
              <h3 className="mt-[22px] mb-2.5 text-cyan">{project.title}</h3>
              <p className="text-[.78rem] leading-[1.75] text-muted">{project.description}</p>
              <div className="tags mt-[18px] flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-line px-2 py-[5px] font-mono text-[.6rem] font-semibold text-[#8fb2b7]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
