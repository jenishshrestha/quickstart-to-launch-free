'use client';

import { authClient } from '@/shared/lib/auth-client';

interface SettingsStatsProps {
  initialSession?: typeof authClient.$Infer.Session;
}

export function SettingsStats({ initialSession }: SettingsStatsProps) {
  const { data: session } = authClient.useSession();

  const currentSession = session || initialSession;

  return (
    <div className="grid gap-6 md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      {/* Left: Section description */}
      <div>
        <h3 className="font-medium text-sm">Account</h3>
        <p className="mt-1 text-muted-foreground text-xs">
          Details about your account registration.
        </p>
      </div>

      {/* Right: Stats */}
      <div className="space-y-3 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Member Since</span>
          <span className="font-medium text-foreground">
            {currentSession?.user?.createdAt
              ? new Date(currentSession.user.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })
              : '—'}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Auth Provider</span>
          <span className="font-medium text-foreground capitalize">
            {currentSession?.user && 'lastLoginMethod' in currentSession.user
              ? String(currentSession.user.lastLoginMethod)
              : 'Credentials'}
          </span>
        </div>
      </div>
    </div>
  );
}
