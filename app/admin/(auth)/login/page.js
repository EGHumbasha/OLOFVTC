import { redirect } from 'next/navigation';
import AuthCard from '@/components/admin/AuthCard';
import { LoginForm } from '@/components/admin/AuthForms';
import { currentAdmin } from '@/lib/auth';
import { dbConfigured } from '@/lib/db';

export const metadata = { title: 'Sign in' };

export default async function LoginPage() {
  if (!dbConfigured) {
    return (
      <AuthCard title="Admin Panel">
        <div className="alert alert-warning text-start small mb-0">
          The database is not connected yet. In Vercel, open this project, go to <strong>Storage</strong>, and connect a <strong>Neon Postgres</strong> database. Then redeploy.
        </div>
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
