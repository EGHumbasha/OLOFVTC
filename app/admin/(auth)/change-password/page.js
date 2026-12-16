import Link from 'next/link';
import AuthCard from '@/components/admin/AuthCard';
import { ChangeForm } from '@/components/admin/AuthForms';
import { requireAdmin } from '@/lib/auth';

export const metadata = { title: 'Change password' };

export default async function ChangePasswordPage() {
  const user = await requireAdmin({ allowPasswordChange: true });
  return (
    <AuthCard title="Change Password" back={false}>
      <ChangeForm forced={user.must_change_password} />
      {!user.must_change_password && <p className="mt-3 mb-0 small"><Link href="/admin">Back to dashboard</Link></p>}
    </AuthCard>
  );
}
