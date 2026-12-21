import { redirect } from 'next/navigation';
import AuthCard from '@/components/admin/AuthCard';
import { LoginForm } from '@/components/admin/AuthForms';
import DbSetupHelp from '@/components/admin/DbSetupHelp';
import { currentAdmin } from '@/lib/auth';
import { setupStatus } from '@/lib/db';

export const metadata = { title: 'Sign in' };

export default async function LoginPage() {
  const status = await setupStatus();
  if (status.state === 'no_db') {
    return <AuthCard title="Admin Panel"><DbSetupHelp /></AuthCard>;
  }
  if (status.state === 'db_error') {
    return (
      <AuthCard title="Admin Panel">
        <div className="alert alert-danger text-start small">
          <strong>The website cannot reach its database.</strong> Error: <code>{status.reason}</code>
        </div>
        <p className="small text-muted text-start mb-0">In Vercel, open <strong>Storage</strong>, check the Neon database is connected to this project for <strong>Production</strong>, then <strong>Redeploy</strong>. If it still fails, send this error to your web developer.</p>
      </AuthCard>
    );
  }
  if (status.state === 'no_admin') {
    return (
      <AuthCard title="Admin Panel">
        <div className="alert alert-warning text-start small">
          <strong>The database is connected, but there is no admin account yet.</strong>
          {status.reason && <> {status.reason}</>}
        </div>
        <ol className="small text-start ps-3 mb-0">
          <li>In Vercel, open <strong>Settings → Environment Variables</strong>.</li>
          <li>Add <code>ADMIN_EMAIL</code> (your email) and <code>ADMIN_PASSWORD</code> (at least 8 characters, no quotes). Tick <strong>Production</strong>.</li>
          <li>Go to <strong>Deployments</strong>, click <strong>⋯</strong> on the latest one, choose <strong>Redeploy</strong>.</li>
          <li>Reload this page and sign in with that email and password.</li>
        </ol>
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
