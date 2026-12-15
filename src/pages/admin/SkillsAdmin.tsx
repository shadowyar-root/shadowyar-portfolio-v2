import { useCallback, useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { supabase } from '../../lib/supabase';
import type { Skill } from '../../types/content';

const EMPTY: Omit<Skill, 'id' | 'created_at'> = {
  icon: '',
  name: '',
  description: '',
  level: 50,
  category: 'skill',
  language_label: 'LEARNING / DEVELOPING',
  sort_order: 0,
};

export function SkillsAdmin() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [draft, setDraft] = useState(EMPTY);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const { data, error: loadError } = await supabase.from('skills').select('*').order('sort_order');
    if (loadError) {
      setError(loadError.message);
      return;
    }
    setSkills((data as Skill[]) ?? []);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const reset = () => {
    setDraft(EMPTY);
    setEditingId(null);
  };

  const save = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const payload = {
      icon: draft.icon,
      name: draft.name,
      description: draft.description,
      level: draft.level,
      category: draft.category,
      language_label: draft.language_label,
      sort_order: draft.sort_order,
    };
    const { error: saveError } = editingId
      ? await supabase.from('skills').update(payload).eq('id', editingId)
      : await supabase.from('skills').insert(payload);
    setBusy(false);
    if (saveError) {
      setError(saveError.message);
      return;
    }
    reset();
    await load();
  };

  const remove = async (id: string) => {
    const { error: deleteError } = await supabase.from('skills').delete().eq('id', id);
    if (deleteError) {
      setError(deleteError.message);
      return;
    }
    await load();
  };

  return (
    <section>
      <h3 className="mb-4 text-cyan">SKILLS</h3>
      {error && <p className="mb-4 border border-[#ff4268] px-3 py-2 font-mono text-[.7rem] text-[#ff4268]">{error}</p>}
      <form onSubmit={save} className="mb-8 grid gap-3 border border-line bg-[rgba(3,10,14,.6)] p-5 md:grid-cols-2">
        <input
          placeholder="NAME"
          required
          value={draft.name}
          onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          className="field"
        />
        <input
          placeholder="ICON (e.g. </> or Py)"
          value={draft.icon}
          onChange={(e) => setDraft({ ...draft, icon: e.target.value })}
          className="field"
        />
        <textarea
          placeholder="DESCRIPTION"
          value={draft.description}
          onChange={(e) => setDraft({ ...draft, description: e.target.value })}
          className="field md:col-span-2"
          rows={2}
        />
        <label className="flex items-center gap-3 font-mono text-[.7rem] text-muted">
          LEVEL
          <input
            type="range"
            min={0}
            max={100}
            value={draft.level}
            onChange={(e) => setDraft({ ...draft, level: Number(e.target.value) })}
            className="flex-1 accent-[#00eaff]"
          />
          <span className="text-cyan">{draft.level}%</span>
        </label>
        <select
          value={draft.category}
          onChange={(e) => setDraft({ ...draft, category: e.target.value as Skill['category'] })}
          className="field"
        >
          <option value="skill">SKILL</option>
          <option value="language">LANGUAGE MODULE</option>
        </select>
        <input
          placeholder="SORT ORDER (number)"
          type="number"
          value={draft.sort_order}
          onChange={(e) => setDraft({ ...draft, sort_order: Number(e.target.value) })}
          className="field"
        />
        <div className="flex gap-3">
          <button type="submit" disabled={busy} className="btn-primary">
            {busy ? 'SAVING...' : editingId ? 'UPDATE' : 'ADD SKILL'}
          </button>
          {editingId && (
            <button type="button" onClick={reset} className="btn-ghost">
              CANCEL
            </button>
          )}
        </div>
      </form>
      <div className="grid gap-3">
        {skills.map((skill) => (
          <div key={skill.id} className="flex items-center justify-between gap-4 border border-line bg-panel p-4">
            <div>
              <span className="num font-mono text-[.62rem] font-bold text-neon">{skill.icon}</span>
              <strong className="ml-3 text-cyan">{skill.name}</strong>
              <span className="ml-2 font-mono text-[.62rem] text-muted">
                {skill.level}% · {skill.category.toUpperCase()}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setEditingId(skill.id);
                  setDraft({
                    icon: skill.icon,
                    name: skill.name,
                    description: skill.description,
                    level: skill.level,
                    category: skill.category,
                    language_label: skill.language_label,
                    sort_order: skill.sort_order,
                  });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-ghost"
              >
                EDIT
              </button>
              <button onClick={() => void remove(skill.id)} className="btn-danger">
                DELETE
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
