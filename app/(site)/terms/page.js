import PageHeader from '@/components/PageHeader';
import PolicyContact from '@/components/PolicyContact';
import { getSettings } from '@/lib/settings';

export const metadata = { title: 'Terms & Conditions' };

const SECTIONS = [
  ['bi-file-text', '1. Use of This Website', 'This website is provided for general information and enrollment purposes only. You agree not to misuse the website, submit false information, or attempt to gain unauthorised access to any part of our systems.'],
  ['bi-pencil-square', '2. Enrollment & Admission', 'Submitting an enrollment application does not guarantee admission. All applications are reviewed by our admissions team. We reserve the right to accept or decline any application. Confirmed enrollment is subject to payment of applicable fees and acceptance of our Student Code of Conduct.'],
  ['bi-cash-coin', '3. Fees & Payments', "Course fees are published on request and are subject to change. Fees paid are non-refundable unless the Centre cancels a course. Partial refunds may be considered at the Centre's discretion in exceptional circumstances."],
  ['bi-camera', '4. Photographs & Media', 'The Centre may photograph or record students during training activities for use in promotional materials. Students who object must notify the Centre in writing before commencement of their course.'],
  ['bi-shield', '5. Intellectual Property', 'All content on this website — including text, images, logos, and course materials — is the property of Our Lady of Fatima Vocational Training Centre and may not be reproduced without written permission.'],
  ['bi-exclamation-triangle', '6. Limitation of Liability', 'The Centre is not liable for any indirect or consequential loss arising from use of this website or enrolment in our programmes. We make no warranty that the website will be uninterrupted or error-free.'],
  ['bi-geo-alt', '7. Governing Law', 'These Terms are governed by the laws of Zimbabwe. Any disputes shall be subject to the exclusive jurisdiction of the courts of Zimbabwe.'],
];

export default async function TermsPage() {
  const s = await getSettings();
  return (
    <>
      <PageHeader title="Terms & Conditions" crumbs={[{ label: 'Terms & Conditions' }]} />
      <div className="container pb-5" style={{ maxWidth: 860 }}>
        <div className="policy-section">
          <p className="text-muted"><strong>Last updated:</strong> May 2025</p>
          <p>By accessing this website or enrolling at Our Lady of Fatima Vocational Training Centre (&ldquo;the Centre&rdquo;), you agree to be bound by these Terms &amp; Conditions. Please read them carefully.</p>
          {SECTIONS.map(([icon, h, p]) => (
            <div key={h}>
              <h4><i className={`bi ${icon} me-2`} />{h}</h4>
              <p>{p}</p>
            </div>
          ))}
          <h4><i className="bi bi-envelope me-2" />8. Contact</h4>
          <p className="mb-1">For questions about these Terms, please contact:</p>
          <PolicyContact s={s} />
        </div>
      </div>
    </>
  );
}
