import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { SiteProfile } from '../types/content';

export function About() {
  const [profile, setProfile] = useState<SiteProfile | null>(null);

  useEffect(() => {
    supabase
      .from('site_profile')
      .select('*')
      .maybeSingle()
      .then(({ data }) => setProfile((data as SiteProfile | null) ?? null));
  }, []);

  const githubHandle = profile?.github_url?.replace(/^https?:\/\/(www\.)?github\.com\//, '') ?? '';

  return (
    <main className="page min-h-screen pt-[150px]">
      <div className="wrap">
        <div className="page-head mb-[50px]">
          <div className="section-kicker mb-2 font-mono text-[.68rem] font-bold tracking-[2px] text-neon">
            01 // PROFILE
          </div>
          <h2 className="mb-10 text-[clamp(2rem,5vw,3.4rem)] tracking-[-2px]">ABOUT_ME</h2>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <article className="card relative border border-line bg-panel p-7 shadow-glow before:absolute before:-top-px before:left-[25px] before:h-0.5 before:w-[35px] before:bg-cyan before:content-['']">
            <p className="leading-[1.9] text-muted">
              I'm <b>{profile?.name ?? 'ShadowYar'}</b>
              {profile?.bio ??
                ", a student focused on programming, web development and Linux. I enjoy understanding technology from the interface down to the command line. My current foundation is HTML, CSS, Python and Linux, while I continue developing toward professional-level software and cybersecurity skills."}
            </p>
          </article>
          <article className="card facts relative grid gap-[13px] border border-line bg-panel p-7 shadow-glow before:absolute before:-top-px before:left-[25px] before:h-0.5 before:w-[35px] before:bg-cyan before:content-['']">
            {[
              ['HANDLE', profile?.name ?? 'ShadowYar'],
              ['FOCUS', 'Web / Programming'],
              ['OS', 'Linux'],
              ['LANGUAGE', 'English — Learning'],
              ['GITHUB', githubHandle || 'shadowyar-root'],
            ].map(([label, value]) => (
              <div
                key={label}
                className="fact flex justify-between border-b border-dashed border-line pb-2.5 font-mono text-[.72rem] font-bold"
              >
                <span>{label}</span>
                <span className="text-cyan">{value}</span>
              </div>
            ))}
          </article>
        </div>
      </div>
    </main>
  );
}
