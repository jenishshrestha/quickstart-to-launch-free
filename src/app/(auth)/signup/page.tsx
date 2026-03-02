import type { Metadata } from 'next';
import { SignupForm } from '@/features/auth/components/signup-form';

export const metadata: Metadata = {
  title: 'Sign Up | QuickStart',
  description: 'Create an account to get started with QuickStart.',
};

export default function SignupPage() {
  return <SignupForm />;
}
