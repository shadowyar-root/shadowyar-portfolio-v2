const CONTACT_CARDS = [
  { label: 'GITHUB', href: 'https://github.com/shadowyar-root', text: 'github.com/shadowyar-root' },
  { label: 'EMAIL', href: 'mailto:mohammadyarjafar6@gmail.com', text: 'mohammadyarjafar6@gmail.com' },
];

export function Contact() {
  return (
    <main className="page min-h-screen pt-[150px]">
      <div className="wrap">
        <div className="page-head mb-[50px]">
          <div className="section-kicker mb-2 font-mono text-[.68rem] font-bold tracking-[2px] text-neon">
            04 // CONNECTION
          </div>
          <h2 className="mb-10 text-[clamp(2rem,5vw,3.4rem)] tracking-[-2px]">CONTACT</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 min-[500px]:grid-cols-2">
          {CONTACT_CARDS.map((card) => (
            <div
              key={card.label}
              className="card relative border border-line bg-panel p-7 shadow-glow before:absolute before:-top-px before:left-[25px] before:h-0.5 before:w-[35px] before:bg-cyan before:content-['']"
            >
              <small className="mb-2.5 block font-mono text-[.62rem] font-bold text-muted">
                {card.label}
              </small>
              <a
                href={card.href}
                className="text-cyan hover:underline"
                {...(card.href.startsWith('http')
                  ? { target: '_blank', rel: 'noopener' }
                  : {})}
              >
                {card.text}
              </a>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
