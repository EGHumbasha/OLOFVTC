import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { getSettings } from '@/lib/settings';

export const metadata = { title: 'FAQs & Help' };

export default async function FaqPage() {
  const s = await getSettings();
  const faqs = [
    ['What courses do you offer?', <>We offer Hairdressing, Bakery Studies, Catering, Cutting &amp; Designing, Interior Home Decor, Beauty Therapy, Computers, Welding &amp; Sheet Metalwork, Woodwork, and Events Decor. Visit our <Link href="/courses">Courses page</Link> for details.</>],
    ['How do I enroll?', <>Fill in our online <Link href="/enroll">Enrollment Form</Link> or visit us at {s.school_address}. Our admissions team will contact you within 2–3 business days.</>],
    ['What are the entry requirements?', <>Requirements vary per course. Generally, applicants should be at least 16 years of age and have completed basic secondary education. Contact us for course-specific requirements.</>],
    ['How long are the courses?', <>Course duration ranges from 3 months to 1 year depending on the programme. Please <Link href="/contact">contact us</Link> for the schedule of your preferred course.</>],
    ['Are the certificates recognised?', <>Yes. Our certificates are recognised by relevant Zimbabwe accreditation bodies, enhancing your employability and providing a solid foundation for further study.</>],
    ['What are the fees?', <>Fees vary by course. Please <Link href="/contact">contact our admissions office</Link> or call <strong>{s.school_phone}</strong> for the current fee structure.</>],
    ['Where are you located?', <>We are located at <strong>{s.school_address}, Zimbabwe</strong>. See our <Link href="/contact">Contact page</Link> for a map.</>],
  ];
  return (
    <>
      <PageHeader title="FAQs & Help" crumbs={[{ label: 'FAQs' }]} />
      <div className="container pb-5" style={{ maxWidth: 800 }}>
        <div className="text-center mb-5">
          <h6 className="text-primary text-uppercase">Help Centre</h6>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="accordion" id="faqAccordion">
          {faqs.map(([q, a], k) => (
            <div className="accordion-item mb-3 border rounded" key={k}>
              <h3 className="accordion-header">
                <button className={`accordion-button${k ? ' collapsed' : ''}`} type="button" data-bs-toggle="collapse" data-bs-target={`#faq${k}`} aria-expanded={k === 0} aria-controls={`faq${k}`}>{q}</button>
              </h3>
              <div id={`faq${k}`} className={`accordion-collapse collapse${k ? '' : ' show'}`} data-bs-parent="#faqAccordion">
                <div className="accordion-body">{a}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-5">
          <p className="text-muted">Still have questions?</p>
          <Link href="/contact" className="btn btn-primary py-3 px-5">Contact Us</Link>
        </div>
      </div>
    </>
  );
}
