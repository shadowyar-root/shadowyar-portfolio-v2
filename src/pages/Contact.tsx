import { useEffect, useState, type FormEvent } from 'react';
import { supabase } from '../lib/supabase';
import type { SiteProfile } from '../types/content';

export function Contact() {
  const [profile, setProfile] = useState<SiteProfile | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase
      .from('site_profile')
      .select('*')
      .maybeSingle()
      .then(({ data }) => setProfile((data as SiteProfile | null) ?? null));
  }, []);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus('sending');
    setError(null);
    const { error: insertError } = await supabase
      .from('messages')
      .insert({ name, email, subject, body });
    if (insertError) {
      setError(insertError.message);
      setStatus('idle');
      return;
    }
    setStatus('sent');
    setName('');
    setEmail('');
    setSubject('');
    setBody('');
  };

  return (
    <main className="page min-h-screen pt-[150px]">
      <div className="wrap">
        <div className="page-head mb-[50px]">
          <div className="section-kicker mb-2 font-mono text-[.68rem] font-bold tracking-[2px] text-neon">
            04 // CONNECTION
          </div>
          <h2 className="mb-10 text-[clamp(2rem,5vw,3.4rem)] tracking-[-2px]">CONTACT</h2>
        </div>
        <div className="grid gap-4 min-[500px]:grid-cols-2">
          {profile?.github_url && (
            <div className="card relative border border-line bg-panel p-7 shadow-glow before:absolute before:-top-px before:left-[25px] before:h-0.5 before:w-[35px] before:bg-cyan before:content-['']">
              <small className="mb-2.5 block font-mono text-[.62rem] font-bold text-muted">GITHUB</small>
              <a
                href={profile.github_url}
                className="text-cyan hover:underline"
                target="_blank"
                rel="noopener"
              >
                {profile.github_url.replace(/^https?:\/\//, '')}
              </a>
            </div>
          )}
          {profile?.email_url && (
            <div className="card relative border border-line bg-panel p-7 shadow-glow before:absolute before:-top-px before:left-[25px] before:h-0.5 before:w-[35px] before:bg-cyan before:content-['']">
              <small className="mb-2.5 block font-mono text-[.62rem] font-bold text-muted">EMAIL</small>
              <a href={profile.email_url} className="text-cyan hover:underline">
                {profile.email_url.replace(/^mailto:/, '')}
              </a>
            </div>
          )}
        </div>
        <form
          onSubmit={submit}
          className="card relative mt-6 border border-line bg-panel p-7 shadow-glow before:absolute before:-top-px before:left-[25px] before:h-0.5 before:w-[35px] before:bg-cyan before:content-['']"
        >
          <div className="section-kicker mb-2 font-mono text-[.68rem] font-bold tracking-[2px] text-neon">
            SEND_MESSAGE
          </div>
          {status === 'sent' && (
            <p className="mb-4 border border-neon px-3 py-2 font-mono text-[.7rem] text-neon">
              MESSAGE TRANSMITTED. I WILL RESPOND SOON.
            </p>
          )}
          {error && (
            <p className="mb-4 border border-[#ff4268] px-3 py-2 font-mono text-[.7rem] text-[#ff4268]">
              {error}
            </p>
          )}
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-1 block font-mono text-[.62rem] font-bold text-muted">NAME</span>
              <input
                required
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="field w-full"
              />
            </label>
            <label className="block">
              <span className="mb-1 block font-mono text-[.62rem] font-bold text-muted">EMAIL</span>
              <input
                required
                type="email"
                maxLength={150}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="field w-full"
              />
            </label>
            <label className="block md:col-span-2">
              <span className="mb-1 block font-mono text-[.62rem] font-bold text-muted">SUBJECT</span>
              <input
                maxLength={150}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="field w-full"
              />
            </label>
            <label className="block md:col-span-2">
              <span className="mb-1 block font-mono text-[.62rem] font-bold text-muted">MESSAGE</span>
              <textarea
                required
                rows={5}
                maxLength={5000}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="field w-full"
              />
            </label>
          </div>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn mt-5 border border-neon bg-[rgba(0,234,255,.04)] px-[18px] py-3 font-mono text-[.68rem] font-bold text-neon transition-all duration-200 hover:bg-neon hover:text-[#00130d] disabled:opacity-50"
          >
            {status === 'sending' ? '[ TRANSMITTING... ]' : '[ SEND MESSAGE ]'}
          </button>
        </form>
      </div>
    </main>
  );
}
