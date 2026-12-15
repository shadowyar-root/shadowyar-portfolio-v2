import { useCallback, useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { supabase } from '../../lib/supabase';
import type { SiteProfile } from '../../types/content';

export function ProfileAdmin() {
  const [profile, setProfile] = useState<SiteProfile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const { data, error: loadError } = await supabase.from('site_profile').select('*').maybeSingle();
    if (loadError) {
      setError(loadError.message);
      return;
    }
    setProfile(data as SiteProfile | null);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  if (!profile) {
    return (
      <section>
        <h3 className="mb-4 text-cyan">PROFILE</h3>
        <p className="font-mono text-[.7rem] text-muted">
          {error ? error : 'NO PROFILE ROW FOUND.'}
        </p>
      </section>
    );
  }

  const save = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    setSaved(false);
    const { error: saveError } = await supabase
      .from('site_profile')
      .update({
        name: profile.name,
        subtitle: profile.subtitle,
        bio: profile.bio,
        tagline: profile.tagline,
        avatar_url: profile.avatar_url,
        github_url: profile.github_url,
        email_url: profile.email_url,
        updated_at: new Date().toISOString(),
      })
      .eq('id', profile.id);
    setBusy(false);
    if (saveError) {
      setError(saveError.message);
      return;
    }
    setSaved(true);
  };

  const field = (label: string, key: keyof SiteProfile, rows = 1) => (
    <label className="block">
      <span className="mb-1 block font-mono text-[.62rem] font-bold text-muted">{label}</span>
      {rows > 1 ? (
        <textarea
          value={(profile[key] as string) ?? ''}
          onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
          rows={rows}
          className="field w-full"
        />
      ) : (
        <input
          value={(profile[key] as string) ?? ''}
          onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
          className="field w-full"
        />
      )}
    </label>
  );

  return (
    <section>
      <h3 className="mb-4 text-cyan">PROFILE</h3>
      {error && <p className="mb-4 border border-[#ff4268] px-3 py-2 font-mono text-[.7rem] text-[#ff4268]">{error}</p>}
      {saved && <p className="mb-4 border border-neon px-3 py-2 font-mono text-[.7rem] text-neon">SAVED.</p>}
      <form onSubmit={save} className="grid gap-4 border border-line bg-[rgba(3,10,14,.6)] p-5 md:grid-cols-2">
        {field('NAME', 'name')}
        {field('SUBTITLE (hero line)', 'subtitle')}
        {field('TAGLINE (footer)', 'tagline')}
        {field('AVATAR URL', 'avatar_url')}
        {field('GITHUB URL', 'github_url')}
        {field('EMAIL LINK', 'email_url')}
        <div className="md:col-span-2">{field('BIO', 'bio', 4)}</div>
        <div>
          <button type="submit" disabled={busy} className="btn-primary">
            {busy ? 'SAVING...' : 'SAVE PROFILE'}
          </button>
        </div>
      </form>
    </section>
  );
}
