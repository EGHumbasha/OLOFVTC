import PageHeader from '@/components/PageHeader';
import EnrollForm from '@/components/EnrollForm';
import { getSettings } from '@/lib/settings';
import { coursesWithSettings } from '@/lib/courses';

export const metadata = { title: 'Enroll With Us' };

export default async function EnrollPage({ searchParams }) {
  const { course } = await searchParams;
  const courses = coursesWithSettings(await getSettings()).map((c) => c.title);
  return (
    <>
      <PageHeader img="/img/cat-1.jpg" title="Enroll With Us" crumbs={[{ label: 'Enroll' }]} />
      <div className="container pb-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="enroll-card">
              <div className="text-center mb-4">
                <p className="section-title bg-white text-center text-primary px-3">Join Us</p>
                <h2 className="mb-2">Start Your Enrollment</h2>
                <p className="text-muted">Fill in the form and our admissions team will contact you within 2–3 business days.</p>
              </div>
              <EnrollForm courses={courses} preselect={typeof course === 'string' ? course : ''} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
