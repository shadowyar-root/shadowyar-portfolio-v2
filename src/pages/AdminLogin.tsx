import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';

export function AdminLogin() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const { error: signInError } = await signIn(email, password);
    setBusy(false);
    if (signInError) {
      setError(signInError);
      return;
    }
    navigate(from, { replace: true });
  };

  return (
    <main className="page flex min-h-screen items-center justify-center pt-[76px]">
      <div className="wrap max-w-md">
        <div className="page-head mb-10 text-center">
          <div className="section-kicker mb-2 font-mono text-[.68rem] font-bold tracking-[2px] text-neon">
            05 // CONTROL
          </div>
          <h2 className="text-[clamp(2rem,5vw,3.4rem)] tracking-[-2px]">ADMIN_ACCESS</h2>
        </div>
        <form
          onSubmit={onSubmit}
          className="card relative border border-line bg-panel p-7 shadow-glow before:absolute before:-top-px before:left-[25px] before:h-0.5 before:w-[35px] before:bg-cyan before:content-['']"
        >
          <label className="mb-1 block font-mono text-[.62rem] font-bold text-muted" htmlFor="email">
            EMAIL
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mb-4 w-full border border-line bg-[rgba(3,10,14,.8)] px-3 py-2.5 font-mono text-sm text-text outline-none focus:border-cyan"
          />
          <label className="mb-1 block font-mono text-[.62rem] font-bold text-muted" htmlFor="password">
            PASSWORD
          </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mb-5 w-full border border-line bg-[rgba(3,10,14,.8)] px-3 py-2.5 font-mono text-sm text-text outline-none focus:border-cyan"
          />
          {error && (
            <p className="mb-4 border border-[#ff4268] bg-[rgba(255,66,104,.08)] px-3 py-2 font-mono text-[.7rem] text-[#ff4268]">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={busy}
            className="btn w-full border border-cyan bg-[rgba(0,234,255,.04)] px-[18px] py-3 font-mono text-[.68rem] font-bold text-cyan transition-all duration-200 hover:bg-cyan hover:text-[#001014] hover:shadow-glow-cyan disabled:opacity-50"
          >
            {busy ? '[ AUTHENTICATING... ]' : '[ SIGN IN ]'}
          </button>
        </form>
      </div>
    </main>
  );
}
