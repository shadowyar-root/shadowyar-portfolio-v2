import { useCallback, useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { supabase } from '../../lib/supabase';
import type { Project } from '../../types/content';

const EMPTY: Omit<Project, 'id' | 'created_at'> = {
  code: '',
  title: '',
  description: '',
  tags: [],
  image_url: '',
  live_url: '',
  repo_url: '',
  published: true,
  sort_order: 0,
};

export function ProjectsAdmin() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [draft, setDraft] = useState(EMPTY);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const { data, error: loadError } = await supabase
      .from('projects')
      .select('*')
      .order('sort_order');
    if (loadError) {
      setError(loadError.message);
      return;
    }
    setProjects((data as Project[]) ?? []);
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
      code: draft.code || `PROJECT_${String(projects.length + 1).padStart(3, '0')}`,
      title: draft.title,
      description: draft.description,
      tags: draft.tags,
      image_url: draft.image_url || null,
      live_url: draft.live_url || null,
      repo_url: draft.repo_url || null,
      published: draft.published,
      sort_order: draft.sort_order,
    };
    const { error: saveError } = editingId
      ? await supabase.from('projects').update(payload).eq('id', editingId)
      : await supabase.from('projects').insert(payload);
    setBusy(false);
    if (saveError) {
      setError(saveError.message);
      return;
    }
    reset();
    await load();
  };

  const remove = async (id: string) => {
    const { error: deleteError } = await supabase.from('projects').delete().eq('id', id);
    if (deleteError) {
      setError(deleteError.message);
      return;
    }
    await load();
  };

  return (
    <section>
      <h3 className="mb-4 text-cyan">PROJECTS</h3>
      {error && <p className="mb-4 border border-[#ff4268] px-3 py-2 font-mono text-[.7rem] text-[#ff4268]">{error}</p>}
      <form onSubmit={save} className="mb-8 grid gap-3 border border-line bg-[rgba(3,10,14,.6)] p-5 md:grid-cols-2">
        <input
          placeholder="TITLE"
          required
          value={draft.title}
          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          className="field"
        />
        <input
          placeholder="CODE (e.g. PROJECT_004)"
          value={draft.code}
          onChange={(e) => setDraft({ ...draft, code: e.target.value })}
          className="field"
        />
        <textarea
          placeholder="DESCRIPTION"
          value={draft.description}
          onChange={(e) => setDraft({ ...draft, description: e.target.value })}
          className="field md:col-span-2"
          rows={3}
        />
        <input
          placeholder="TAGS (comma separated)"
          value={draft.tags.join(', ')}
          onChange={(e) =>
            setDraft({ ...draft, tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean) })
          }
          className="field md:col-span-2"
        />
        <input
          placeholder="IMAGE URL"
          value={draft.image_url ?? ''}
          onChange={(e) => setDraft({ ...draft, image_url: e.target.value })}
          className="field"
        />
        <input
          placeholder="SORT ORDER (number)"
          type="number"
          value={draft.sort_order}
          onChange={(e) => setDraft({ ...draft, sort_order: Number(e.target.value) })}
          className="field"
        />
        <input
          placeholder="LIVE URL"
          value={draft.live_url ?? ''}
          onChange={(e) => setDraft({ ...draft, live_url: e.target.value })}
          className="field"
        />
        <input
          placeholder="REPO URL"
          value={draft.repo_url ?? ''}
          onChange={(e) => setDraft({ ...draft, repo_url: e.target.value })}
          className="field"
        />
        <label className="flex items-center gap-2 font-mono text-[.7rem] text-muted">
          <input
            type="checkbox"
            checked={draft.published}
            onChange={(e) => setDraft({ ...draft, published: e.target.checked })}
          />
          PUBLISHED
        </label>
        <div className="flex gap-3">
          <button type="submit" disabled={busy} className="btn-primary">
            {busy ? 'SAVING...' : editingId ? 'UPDATE' : 'ADD PROJECT'}
          </button>
          {editingId && (
            <button type="button" onClick={reset} className="btn-ghost">
              CANCEL
            </button>
          )}
        </div>
      </form>
      <div className="grid gap-3">
        {projects.map((project) => (
          <div key={project.id} className="flex items-center justify-between gap-4 border border-line bg-panel p-4">
            <div>
              <div className="num font-mono text-[.62rem] font-bold text-neon">{project.code}</div>
              <strong className="text-cyan">{project.title}</strong>
              <span className="ml-2 font-mono text-[.62rem] text-muted">
                {project.published ? 'PUBLISHED' : 'HIDDEN'}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setEditingId(project.id);
                  setDraft({
                    code: project.code,
                    title: project.title,
                    description: project.description,
                    tags: project.tags,
                    image_url: project.image_url ?? '',
                    live_url: project.live_url ?? '',
                    repo_url: project.repo_url ?? '',
                    published: project.published,
                    sort_order: project.sort_order,
                  });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-ghost"
              >
                EDIT
              </button>
              <button onClick={() => void remove(project.id)} className="btn-danger">
                DELETE
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
