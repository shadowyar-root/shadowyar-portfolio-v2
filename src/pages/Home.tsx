import { useEffect, useState } from 'react';
import { useTypingTitle } from '../hooks/useTypingTitle';
import { useTerminalStatus } from '../hooks/useTerminalStatus';
import { supabase } from '../lib/supabase';
import type { SiteProfile } from '../types/content';

const STATS: Array<{ label: string; value: string }> = [
  { label: 'STATUS', value: 'ONLINE' },
  { label: 'FOCUS', value: 'WEB DEV' },
  { label: 'OS', value: 'LINUX' },
  { label: 'SKILLS', value: '05 MODULES' },
];

export function Home() {
  const { text } = useTypingTitle();
  const termOutput = useTerminalStatus();
  const [profile, setProfile] = useState<SiteProfile | null>(null);

  useEffect(() => {
    supabase
      .from('site_profile')
      .select('*')
      .maybeSingle()
      .then(({ data }) => setProfile((data as SiteProfile | null) ?? null));
  }, []);

  return (
    <main className="hero relative flex min-h-screen items-center overflow-hidden pb-20 pt-[76px]">
      <div
        className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(0,234,255,.16)_1px,transparent_1px),linear-gradient(90deg,rgba(0,234,255,.16)_1px,transparent_1px)] [background-size:55px_55px] [mask-image:linear-gradient(#000,transparent_88%)]"
        aria-hidden
      />
      <div
        className="animate-scan absolute top-[28%] h-px w-full bg-gradient-to-r from-transparent via-cyan to-transparent opacity-[.28]"
        aria-hidden
      />
      <div
        className="animate-spin-orb absolute -right-[190px] top-[10%] h-[520px] w-[520px] rounded-full border border-[rgba(0,234,255,.13)] shadow-[0_0_100px_rgba(0,234,255,.05),inset_0_0_80px_rgba(139,92,246,.04)]"
        aria-hidden
      />
      <div className="wrap relative z-[2] grid grid-cols-1 items-center gap-[60px] md:grid-cols-[1.1fr_.9fr]">
        <div>
          <div className="kicker mb-[18px] font-mono text-[.68rem] font-bold tracking-[3px] text-neon">
            ● SYSTEM ONLINE <b className="text-cyan">//</b> PORTFOLIO v2.0
          </div>
          <h1 className="name-title mb-[22px] block w-max max-w-full whitespace-nowrap text-[clamp(2.15rem,12vw,3.6rem)] leading-[.86] tracking-[-2px] md:text-[clamp(3.3rem,8vw,7.2rem)] md:tracking-[-6px]">
            <span className="typing font-extrabold text-cyan [text-shadow:0_0_35px_rgba(0,234,255,.3)]">{text}</span>
            <span className="caret animate-blink ml-[7px] inline-block h-[.8em] w-[4px] bg-neon align-[-.04em]" />
          </h1>
          <div className="subtitle mb-[18px] font-mono text-base font-semibold tracking-[1px] text-[#b4d2d5]">
            {profile?.subtitle ?? 'WEB DEVELOPMENT // PYTHON // LINUX // ENGLISH'}
          </div>
          <p className="lead max-w-[650px] leading-[1.9] text-muted">
            I build modern web experiences, explore Linux systems, and continuously upgrade my
            programming skills. This is my digital command center.
          </p>
          <div className="mt-[30px] flex flex-wrap gap-3">
            <a
              href="/projects"
              className="btn border border-cyan bg-[rgba(0,234,255,.04)] px-[18px] py-3 font-mono text-[.68rem] font-bold text-cyan transition-all duration-200 hover:bg-cyan hover:text-[#001014] hover:shadow-glow-cyan"
            >
              [ VIEW PROJECTS ]
            </a>
            <a
              href="/contact"
              className="btn border border-neon bg-[rgba(0,234,255,.04)] px-[18px] py-3 font-mono text-[.68rem] font-bold text-neon transition-all duration-200 hover:bg-neon hover:text-[#00130d]"
            >
              [ CONNECT ]
            </a>
          </div>
          <div className="terminal mt-[30px] max-w-[680px] border border-line bg-[rgba(3,10,14,.8)] font-mono text-[.72rem] font-semibold shadow-glow">
            <div className="term-head flex h-[30px] items-center gap-[6px] border-b border-line px-[11px]">
              <i className="dot h-[7px] w-[7px] rounded-full bg-[#ff4268]" />
              <i className="dot h-[7px] w-[7px] rounded-full bg-[#ffc83d]" />
              <i className="dot h-[7px] w-[7px] rounded-full bg-neon" />
            </div>
            <div className="term-body px-[17px] py-3.5 leading-[1.9] text-[#8fb7bb]">
              <div>
                <span className="prompt text-neon">shadowyar@kali:~$</span> whoami
              </div>
              <div className="term-output text-[#b8d9dc]">{termOutput}</div>
              <div>
                <span className="prompt text-neon">shadowyar@kali:~$</span>{' '}
                <span className="caret animate-blink inline-block h-[.8em] w-[4px] bg-neon align-[-.04em]" />
              </div>
            </div>
          </div>
          <div className="mt-[28px] grid grid-cols-2 gap-2.5 max-[500px]:grid-cols-2 md:grid-cols-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="border border-line bg-[rgba(0,234,255,.025)] p-3.5"
              >
                <small className="mb-[7px] block font-mono text-[.58rem] font-semibold text-muted">
                  {stat.label}
                </small>
                <strong className="font-mono text-[.8rem] font-extrabold text-cyan">
                  {stat.value}
                </strong>
              </div>
            ))}
          </div>
        </div>
        <div className="identity relative mx-auto w-[min(390px,82vw)]">
          <div
            className="radar absolute -top-[28px] right-0 h-[115px] w-[115px] overflow-hidden rounded-full border border-[rgba(0,234,255,.35)] bg-[repeating-radial-gradient(circle,transparent_0_22px,rgba(0,234,255,.1)_23px_24px)] md:-right-[38px]"
            aria-hidden
          >
            <span className="radar-dot absolute left-[62%] top-[35%] h-[5px] w-[5px] rounded-full bg-neon shadow-[0_0_10px_#00ff9d]" />
          </div>
          <div className="avatar relative aspect-square border border-line bg-[linear-gradient(145deg,rgba(0,234,255,.08),rgba(139,92,246,.05))] p-3 shadow-glow before:absolute before:-left-px before:-top-px before:h-12 before:w-12 before:border-cyan before:[border-width:2px_0_0_2px] before:content-[''] after:absolute after:-bottom-px after:-right-px after:h-12 after:w-12 after:border-cyan after:[border-width:0_2px_2px_0] after:content-['']">
            <img
              alt={`${profile?.name ?? 'ShadowYar'} profile photo`}
              src={profile?.avatar_url || '/profile.jpg'}
              className="block h-full w-full object-cover [filter:saturate(.9)_contrast(1.05)]"
            />
            <div className="badge absolute bottom-2.5 left-0 bg-[#050c11] px-3.5 py-[11px] font-mono text-[.62rem] font-bold leading-relaxed text-neon md:-left-[38px] md:bottom-5">
              ID: {profile?.name ?? 'SHADOWYAR'}
              <br />
              ROLE: DEVELOPER
              <br />
              STATUS: ONLINE
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
