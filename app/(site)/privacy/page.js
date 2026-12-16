import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import PolicyContact from '@/components/PolicyContact';
import { getSettings } from '@/lib/settings';

export const metadata = { title: 'Privacy Policy' };

export default async function PrivacyPage() {
  const s = await getSettings();
  return (
    <>
      <PageHeader title="Privacy Policy" crumbs={[{ label: 'Privacy Policy' }]} />
      <div className="container pb-5" style={{ maxWidth: 860 }}>
        <div className="policy-section">
          <p className="text-muted"><strong>Last updated:</strong> December 2026</p>
          <p>Our Lady of Fatima Vocational Training Centre (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you visit our website or submit information to us.</p>
          <h4><i className="bi bi-shield-check me-2" />1. Information We Collect</h4>
          <ul>
            <li><strong>Contact forms:</strong> Name, email address, optional phone number, and message content when you use our Contact page.</li>
            <li><strong>Enrollment forms:</strong> Full name, email, phone number, date of birth, gender, course selection, and home address.</li>
            <li><strong>Newsletter:</strong> Email address only.</li>
            <li><strong>Automatically collected:</strong> Browser type, IP address, and pages visited (standard server logs kept by our hosting provider).</li>
          </ul>
          <h4><i className="bi bi-gear me-2" />2. How We Use Your Information</h4>
          <ul>
            <li>To respond to your enquiries and contact form submissions.</li>
            <li>To process and follow up on enrollment applications.</li>
            <li>To send newsletter updates (only if you subscribed).</li>
            <li>To improve our website and services.</li>
          </ul>
          <h4><i className="bi bi-share me-2" />3. Sharing Your Information</h4>
          <p>We do not sell, trade, or rent your personal information to third parties. We use trusted service providers to run this website (website hosting, database, and email delivery) strictly for operating it. We may also disclose information if required by law.</p>
          <h4><i className="bi bi-lock me-2" />4. Data Security</h4>
          <p>We implement appropriate technical and organisational measures to protect your data from unauthorised access, alteration, or disclosure. Staff passwords are stored using industry-standard bcrypt hashing, and uploaded files are checked before they are stored.</p>
          <h4><i className="bi bi-person-check me-2" />5. Your Rights</h4>
          <p>You have the right to request access to, correction of, or deletion of your personal data. To exercise these rights, please <Link href="/contact">contact us</Link>.</p>
          <h4><i className="bi bi-envelope me-2" />6. Contact Us About Privacy</h4>
          <p className="mb-1">If you have any questions about this Privacy Policy, please contact:</p>
          <PolicyContact s={s} />
        </div>
      </div>
    </>
  );
}
