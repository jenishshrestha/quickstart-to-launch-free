import Link from 'next/link';
import { Button } from '@/shared/components/ui/button';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center space-y-6 px-4 text-center">
      <div className="space-y-2">
        <h1 className="font-extrabold text-9xl text-zinc-200 tracking-tighter dark:text-zinc-800">
          404
        </h1>
        <h2 className="font-bold text-3xl tracking-tight">Page Not Found</h2>
        <p className="mx-auto max-w-[500px] text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Check the URL or
          return to the homepage.
        </p>
      </div>
      <Button asChild size="lg" className="rounded-full px-8">
        <Link href="/">Return Home</Link>
      </Button>
    </div>
  );
}
