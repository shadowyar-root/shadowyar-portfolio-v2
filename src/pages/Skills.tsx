import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useRevealBars } from '../hooks/useRevealBars';
import type { Skill } from '../types/content';

export function Skills() {
  const [skills, setSkills] = useState<Skill[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useRevealBars([skills === null]);

  useEffect(() => {
    supabase
      .from('skills')
      .select('*')
      .order('sort_order')
      .then(({ data, error: loadError }) => {
        if (loadError) {
          setError(loadError.message);
          setSkills([]);
          return;
        }
        setSkills((data as Skill[]) ?? []);
      });
  }, []);

  const skillCards = (skills ?? []).filter((skill) => skill.category === 'skill');
  const languageCards = (skills ?? []).filter((skill) => skill.category === 'language');

  return (
    <main className="page min-h-screen pt-[150px]">
      <div className="wrap">
        <div className="page-head mb-[50px]">
          <div className="section-kicker mb-2 font-mono text-[.68rem] font-bold tracking-[2px] text-neon">
            02 // CAPABILITIES
          </div>
          <h2 className="mb-10 text-[clamp(2rem,5vw,3.4rem)] tracking-[-2px]">SKILL_MATRIX</h2>
        </div>
        {error && (
          <p className="border border-[#ff4268] px-3 py-2 font-mono text-[.7rem] text-[#ff4268]">
            {error}
          </p>
        )}
        <div className="grid grid-cols-1 gap-4 min-[500px]:grid-cols-2 md:grid-cols-4">
          {skillCards.map((skill) => (
            <div
              key={skill.id}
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
        {languageCards.map((language) => (
          <div
            key={language.id}
            className="card relative mt-[22px] border border-line bg-panel p-7 shadow-glow before:absolute before:-top-px before:left-[25px] before:h-0.5 before:w-[35px] before:bg-cyan before:content-['']"
          >
            <div className="section-kicker mb-2 font-mono text-[.68rem] font-bold tracking-[2px] text-neon">
              LANGUAGE MODULE
            </div>
            <h3>{language.name}</h3>
            <p className="muted text-[.8rem] text-muted">{language.description}</p>
            <div className="lang m-[22px_0] grid grid-cols-[1fr_auto] items-center gap-2.5">
              <strong className="text-[.85rem]">{language.name}</strong>
              <span className="font-mono text-[.65rem] font-bold text-neon">
                {language.language_label}
              </span>
              <div className="langbar col-[1/-1] h-[5px] bg-[#102329]">
                <i
                  data-width={`${language.level}%`}
                  className="block h-full w-0 bg-gradient-to-r from-accent to-cyan transition-[width] duration-[1400ms]"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
