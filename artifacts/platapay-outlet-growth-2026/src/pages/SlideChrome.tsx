import type { ReactNode } from 'react';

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
    <div className="relative w-screen h-screen overflow-hidden bg-[radial-gradient(circle_at_78%_18%,rgba(123,45,206,.24),transparent_32%),linear-gradient(135deg,#100816_0%,#180B25_58%,#0C1225_100%)] text-text font-body">
      <div className="absolute inset-y-0 left-[3.2vw] w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
      <div className="absolute top-[5vh] left-[5.2vw] right-[5.2vw] flex items-center justify-between text-[1.5vw] tracking-[.2em] text-muted">
        <span className="font-bold">PLATAPAY</span>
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
    <div className="relative grid h-[9vw] w-[9vw] place-items-center rounded-full border-[.35vw] border-silver bg-[linear-gradient(145deg,#F4F5F7,#70737A_42%,#ECEEF1_58%,#8E9298)] shadow-[0_0_5vw_rgba(123,45,206,.35)]">
      <div className="grid h-[6.5vw] w-[6.5vw] place-items-center rounded-full bg-[#120A17] text-[4vw] font-display font-extrabold text-silver">
        P
      </div>
    </div>
  );
}