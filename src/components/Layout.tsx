import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../navLinks';

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Escape closes an open mobile menu for keyboard users.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <>
      <header className="fixed top-0 z-[1000] w-full border-b border-line bg-[rgba(2,5,9,.7)] backdrop-blur-[18px]">
        <div className="wrap nav flex h-[76px] items-center justify-between">
          <NavLink to="/" className="logo font-mono text-[1.05rem] font-extrabold tracking-[2px]">
            SHADOW<b className="text-cyan">YAR</b>
            <i className="not-italic text-neon">_</i>
          </NavLink>
          <button
            type="button"
            aria-controls="primary-navigation"
            aria-expanded={open}
            aria-label="Toggle navigation menu"
            className="menu block cursor-pointer border-0 bg-transparent p-0 font-sans text-3xl text-cyan md:hidden"
            onClick={() => setOpen((value) => !value)}
          >
            ☰
          </button>
          <nav
            aria-label="Primary navigation"
            id="primary-navigation"
            className={
              open
                ? 'absolute left-0 top-[76px] flex w-full flex-col gap-0 bg-[#03080c] p-5'
                : 'hidden gap-[25px] md:flex'
            }
          >
            <ul className={open ? 'flex flex-col gap-4' : 'flex list-none gap-[25px]'}>
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `font-mono text-[.7rem] font-semibold transition-colors duration-200 hover:text-cyan hover:[text-shadow:0_0_12px_#00eaff] ${
                        isActive ? 'text-cyan [text-shadow:0_0_12px_#00eaff]' : 'text-muted'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      {children}
      <footer className="border-t border-line py-[30px] font-mono text-[.62rem] font-semibold text-muted">
        <div className="wrap flex flex-col max-[500px]:leading-8 md:flex-row md:items-center md:justify-between">
          <span>SHADOWYAR // DIGITAL IDENTITY</span>
          <span>BUILD. LEARN. EVOLVE.</span>
          <Link to="/admin" className="transition-colors duration-200 hover:text-cyan">
            [ ADMIN ]
          </Link>
        </div>
      </footer>
    </>
  );
}
