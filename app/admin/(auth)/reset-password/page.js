import Link from 'next/link';
import AuthCard from '@/components/admin/AuthCard';
import { ResetForm } from '@/components/admin/AuthForms';

export const metadata = { title: 'Choose a new password' };

export default async function ResetPage({ searchParams }) {
  const { token } = await searchParams;
  return (
    <AuthCard title="New Password">
      {typeof token === 'string' && token ? <ResetForm token={token} /> : <div className="alert alert-danger">This reset link is invalid. <Link href="/admin/forgot-password">Ask for a new one.</Link></div>}
    </AuthCard>
  );
}
