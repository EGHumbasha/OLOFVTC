import { redirect } from 'next/navigation';
import AuthCard from '@/components/admin/AuthCard';
import { LoginForm } from '@/components/admin/AuthForms';
import { currentAdmin } from '@/lib/auth';
import DbSetupHelp from '@/components/admin/DbSetupHelp';
import { dbConfigured } from '@/lib/db';

export const metadata = { title: 'Sign in' };

export default async function LoginPage() {
  if (!dbConfigured) {
    return (
      <AuthCard title="Admin Panel">
        <DbSetupHelp />
      </AuthCard>
    );
  }
  if (await currentAdmin()) redirect('/admin');
  return (
    <AuthCard title="Admin Panel">
      <LoginForm />
    </AuthCard>
  );
}
