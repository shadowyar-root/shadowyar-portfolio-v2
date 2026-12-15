import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Project } from '../types/content';

export function Projects() {
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase
      .from('projects')
      .select('*')
      .eq('published', true)
      .order('sort_order')
      .then(({ data, error: loadError }) => {
        if (loadError) {
          setError(loadError.message);
          setProjects([]);
          return;
        }
        setProjects(
          (data as Project[]).map((project, index) => ({
            ...project,
            code: project.code || `PROJECT_${String(index + 1).padStart(3, '0')}`,
          })),
        );
      });
  }, []);

  return (
    <main className="page min-h-screen pt-[150px]">
      <div className="wrap">
        <div className="page-head mb-[50px]">
          <div className="section-kicker mb-2 font-mono text-[.68rem] font-bold tracking-[2px] text-neon">
            03 // BUILD LOG
          </div>
          <h2 className="mb-10 text-[clamp(2rem,5vw,3.4rem)] tracking-[-2px]">PROJECTS</h2>
        </div>
        {error && (
          <p className="border border-[#ff4268] px-3 py-2 font-mono text-[.7rem] text-[#ff4268]">
            {error}
          </p>
        )}
        {projects === null && <p className="font-mono text-[.7rem] text-muted">LOADING...</p>}
        {projects !== null && projects.length === 0 && (
          <p className="font-mono text-[.7rem] text-muted">NO PROJECTS PUBLISHED YET.</p>
        )}
        {projects !== null && projects.length > 0 && (
          <div className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.id}
                className="min-h-[230px] border border-line bg-panel p-[25px] transition-all duration-[250ms] ease-hud hover:-translate-y-[5px] hover:border-cyan"
              >
                <div className="num font-mono text-[.62rem] font-bold text-neon">{project.code}</div>
                <h3 className="mt-[22px] mb-2.5 text-cyan">{project.title}</h3>
                <p className="text-[.78rem] leading-[1.75] text-muted">{project.description}</p>
                {project.tags.length > 0 && (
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
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
