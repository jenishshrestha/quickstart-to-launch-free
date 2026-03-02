'use client';

import { cn } from '@/shared/lib/utils';

const techStack = [
  { name: 'Next.js 16', highlight: true },
  { name: 'Bun', highlight: false },
  { name: 'Tailwind 4', highlight: false },
  { name: 'Drizzle ORM', highlight: true },
  { name: 'Better Auth', highlight: false },
  { name: 'PostgreSQL', highlight: false },
  { name: 'TypeScript', highlight: false },
  { name: 'Antigravity', highlight: true },
];

export function FloatingStack({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'flex items-center gap-8 rounded-full border border-zinc-800/50 bg-zinc-950/40 px-8 py-4 backdrop-blur-md',
        className,
      )}
    >
      <span className="mr-4 font-bold text-[10px] text-zinc-500 uppercase tracking-widest">
        Powered By
      </span>
      <div className="flex items-center gap-8">
        {techStack.map((tech) => (
          <div
            key={tech.name}
            className={cn(
              'font-bold text-[11px] tracking-tight transition-all duration-500',
              tech.highlight ? 'text-primary/80' : 'text-zinc-600',
            )}
          >
            {tech.name}
          </div>
        ))}
      </div>
    </div>
  );
}
