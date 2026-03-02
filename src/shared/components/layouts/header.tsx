'use client';

import Link from 'next/link';
import React from 'react';
import { UserAccountNav } from '@/features/auth';
import { Button } from '@/shared/components/ui/button';
import { cn } from '@/shared/lib/utils';
import { useServerSession } from '@/shared/providers/session-provider';
import { Logo } from './logo';
import { ThemeToggle } from './theme-toggle';

export function Header() {
  const { session } = useServerSession();
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Platform', href: '#' },
    { name: 'Architecture', href: '/docs/architecture' },
    { name: 'Docs', href: '/docs' },
    { name: 'Pricing', href: '#' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 z-50 w-full border-b transition-all duration-300',
        isScrolled
          ? 'border-border bg-background/80 py-3 backdrop-blur-md'
          : 'border-transparent bg-transparent py-5',
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Left: Logo */}
        <div className="flex-1">
          <Logo textClassName="text-xl font-black tracking-tighter" />
        </div>

        {/* Center: Nav (Modern Builder Style) */}
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="font-medium text-sm text-zinc-400 transition-colors hover:text-white"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="flex flex-1 items-center justify-end gap-3">
          <ThemeToggle />
          {session ? (
            <UserAccountNav />
          ) : (
            <>
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="hidden text-zinc-400 hover:text-white sm:inline-flex"
              >
                <Link href="/login">Log in</Link>
              </Button>
              <Button
                asChild
                size="sm"
                className="rounded-full bg-primary px-5 font-bold hover:bg-primary/90"
              >
                <Link href="/signup">Get Started</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
