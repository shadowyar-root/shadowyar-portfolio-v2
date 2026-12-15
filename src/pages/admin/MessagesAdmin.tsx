import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import type { Message } from '../../types/content';

export function MessagesAdmin() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    const { data, error: loadError } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false });
    if (loadError) {
      setError(loadError.message);
      return;
    }
    setMessages((data as Message[]) ?? []);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const toggleRead = async (message: Message) => {
    const { error: updateError } = await supabase
      .from('messages')
      .update({ is_read: !message.is_read })
      .eq('id', message.id);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    await load();
  };

  const remove = async (id: string) => {
    const { error: deleteError } = await supabase.from('messages').delete().eq('id', id);
    if (deleteError) {
      setError(deleteError.message);
      return;
    }
    await load();
  };

  return (
    <section>
      <h3 className="mb-4 text-cyan">MESSAGES</h3>
      {error && <p className="mb-4 border border-[#ff4268] px-3 py-2 font-mono text-[.7rem] text-[#ff4268]">{error}</p>}
      {messages.length === 0 && (
        <p className="font-mono text-[.7rem] text-muted">NO MESSAGES YET.</p>
      )}
      <div className="grid gap-3">
        {messages.map((message) => (
          <article
            key={message.id}
            className={`border p-4 ${message.is_read ? 'border-line bg-panel opacity-70' : 'border-cyan bg-panel'}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <strong className="text-cyan">{message.name}</strong>
                <span className="ml-3 font-mono text-[.65rem] text-muted">{message.email}</span>
              </div>
              <span className="font-mono text-[.6rem] text-muted">
                {new Date(message.created_at).toLocaleString()}
              </span>
            </div>
            {message.subject && (
              <div className="mt-2 font-mono text-[.7rem] font-bold text-neon">{message.subject}</div>
            )}
            <p className="mt-2 whitespace-pre-line text-[.78rem] leading-[1.7] text-[#b8d9dc]">{message.body}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={() => void toggleRead(message)} className="btn-ghost">
                {message.is_read ? 'MARK UNREAD' : 'MARK READ'}
              </button>
              <button onClick={() => void remove(message.id)} className="btn-danger">
                DELETE
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
