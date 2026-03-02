'use client';

const logos = [
  { name: 'NEXT.JS', style: 'font-black tracking-tighter' },
  { name: 'BUN', style: 'font-extrabold italic tracking-tight' },
  { name: 'TAILWIND', style: 'font-bold uppercase tracking-widest' },
  { name: 'DRIZZLE', style: 'font-medium tracking-normal' },
  { name: 'POSTGRES', style: 'font-black tracking-tight' },
  { name: 'RESEND', style: 'font-light uppercase tracking-widest' },
  { name: 'GITHUB', style: 'font-bold tracking-tighter' },
];

export function TechStackLogos() {
  return (
    <div className="w-full border-border/50 border-t py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="mb-12 text-center font-bold text-xs text-zinc-500 uppercase tracking-[0.2em]">
          Engineered with world-class technologies
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-10 opacity-40 grayscale transition-all duration-700 hover:grayscale-0 sm:gap-x-16 lg:gap-x-20">
          {logos.map((logo) => (
            <div
              key={logo.name}
              className={`cursor-default text-white text-xl transition-colors hover:text-primary sm:text-2xl ${logo.style}`}
            >
              {logo.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
