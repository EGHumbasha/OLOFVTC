import AuthCard from '@/components/admin/AuthCard';
import { ForgotForm } from '@/components/admin/AuthForms';

export const metadata = { title: 'Forgot password' };

export default function ForgotPage() {
  return <AuthCard title="Forgot Password"><ForgotForm /></AuthCard>;
}
