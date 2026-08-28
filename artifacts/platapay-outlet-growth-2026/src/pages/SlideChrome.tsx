import type { ReactNode } from 'react';

const base = import.meta.env.BASE_URL;

export function Frame({
  children,
  chapter = 'GROWTH EXPERIENCE',
  index = '',
}: {
  children: ReactNode;
  chapter?: string;
  index?: string;
}) {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[radial-gradient(circle_at_78%_18%,rgba(76,0,138,.28),transparent_32%),linear-gradient(135deg,#100816_0%,#180B25_58%,#0C1225_100%)] text-text font-body">
      <div className="absolute inset-y-0 left-[3.2vw] w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
      <div className="absolute top-[5vh] left-[5.2vw] right-[5.2vw] flex items-center justify-between text-[1.5vw] tracking-[.2em] text-muted">
        <img
          src={base + 'media/platapay-logo.jpeg'}
          crossOrigin="anonymous"
          className="h-[3.4vw] w-[8.8vw] rounded-[.35vw] border border-white/15 object-contain"
          alt="PlataPay"
        />
        <span>{chapter}</span>
        <span>{index}</span>
      </div>
      <div className="absolute right-[-9vw] bottom-[-18vh] h-[48vh] w-[28vw] rounded-full border border-primary/25" />
      <div className="absolute right-[-4vw] bottom-[-11vh] h-[34vh] w-[20vw] rounded-full border border-white/10" />
      {children}
    </div>
  );
}

export function PMark() {
  return (
    <img
      src={base + 'media/platapay-logo.jpeg'}
      crossOrigin="anonymous"
      className="h-[9vw] w-[12vw] rounded-[.8vw] border border-white/15 object-contain shadow-[0_0_5vw_rgba(76,0,138,.4)]"
      alt="PlataPay"
    />
  );
}