import { redirect } from 'next/navigation';
import { ChangePasswordForm, SettingsForm, SettingsStats } from '@/features/settings';
import { PageHeader } from '@/shared/components/layouts/page-header';
import { Separator } from '@/shared/components/ui/separator';
import { getServerSession } from '@/shared/lib/dal/session';

export default async function SettingsPage() {
  const session = await getServerSession();

  if (!session) {
    redirect('/login');
  }

  const showPasswordSection =
    session.user &&
    (!('lastLoginMethod' in session.user) || session.user.lastLoginMethod === 'email');

  return (
    <div className="space-y-2">
      <PageHeader>
        <PageHeader.Title>Settings</PageHeader.Title>
        <PageHeader.Description>
          Manage your account settings and preferences.
        </PageHeader.Description>
      </PageHeader>

      <div className="space-y-8 pt-4">
        <SettingsForm initialSession={session} />
        {showPasswordSection && (
          <>
            <Separator />
            <ChangePasswordForm />
          </>
        )}
        <Separator />
        <SettingsStats initialSession={session} />
      </div>
    </div>
  );
}
