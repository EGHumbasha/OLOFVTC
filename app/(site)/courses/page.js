import Link from 'next/link';
import CourseGrid from '@/components/CourseGrid';
import { getSettings } from '@/lib/settings';
import { coursesWithSettings } from '@/lib/courses';

export const metadata = {
  title: 'Our Courses',
  description: 'Vocational courses in hairdressing, bakery, catering, beauty therapy, computers, welding, woodwork, and events decor.',
};

const WHY = [
  ['#005f99', 'fa-chalkboard-teacher', 'Expert Instructors', 'Industry-experienced tutors who bring real-world knowledge into every lesson.'],
  ['#ff8c00', 'fa-tools', 'Hands-On Training', 'Learn by doing — our workshops and studios are fully equipped for practical work.'],
  ['#28a745', 'fa-certificate', 'Recognised Certificate', 'Graduate with a nationally recognised qualification that opens doors to employment.'],
  ['#8e24aa', 'fa-briefcase', 'Career Support', 'Job placement assistance, entrepreneurship guidance, and alumni networking.'],
];

export default async function CoursesPage() {
  const courses = coursesWithSettings(await getSettings());
  return (
    <>
      <div className="courses-header">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9 text-center">
              <p className="text-white text-uppercase fw-bold mb-2" style={{ letterSpacing: 3, fontSize: '.82rem', opacity: 0.8 }}>What We Offer</p>
              <h1 className="display-4 fw-bold text-white mb-3 animated slideInDown">Vocational Courses</h1>
              <p className="text-white mb-4 mx-auto" style={{ opacity: 0.85, fontSize: '1.05rem', maxWidth: 580 }}>Practical, industry-recognised training that turns your passion into a profession.</p>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center">
                  <li className="breadcrumb-item"><Link className="text-white" href="/">Home</Link></li>
                  <li className="breadcrumb-item text-white active" aria-current="page">Courses</li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div className="stats-bar">
        <div className="container">
          <div className="row g-3 justify-content-center">
            {[['10+', 'Vocational Courses'], ['500+', 'Graduates'], ['25+', 'Years of Training'], ['100%', 'Practical Focus']].map(([n, l]) => (
              <div className="col-6 col-md-3" key={l}><div className="stat-item"><div className="num">{n}</div><div className="lbl">{l}</div></div></div>
            ))}
          </div>
        </div>
      </div>

      <section className="py-5" style={{ background: 'var(--light-bg)' }}>
        <div className="container py-3">
          <div className="section-header">
            <div className="sub">Our Programmes</div>
            <h2>Choose Your Course <span className="course-count-badge">{courses.length} Available</span></h2>
            <p className="lead">All courses include hands-on practical training, experienced instructors, and a nationally recognised certificate.</p>
          </div>
          <CourseGrid courses={courses} />
        </div>
      </section>

      <section className="py-5 bg-white">
        <div className="container py-3">
          <div className="section-header">
            <div className="sub">Why Train With Us</div>
            <h2>The Fatima Advantage</h2>
            <p className="lead">We go beyond classroom theory to prepare you for real-world success.</p>
          </div>
          <div className="row g-4">
            {WHY.map(([bg, icon, h, p]) => (
              <div className="col-sm-6 col-lg-3" key={h}>
                <div className="why-card">
                  <div className="why-icon" style={{ background: bg }}><i className={`fas ${icon}`} /></div>
                  <h6>{h}</h6>
                  <p>{p}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5" style={{ background: 'var(--light-bg)' }}>
        <div className="container">
          <div className="cta-banner">
            <h2>Ready to Start Your Journey?</h2>
            <p>Applications are open. Take the first step toward a skilled, fulfilling career — apply today and our admissions team will be in touch within 2–3 business days.</p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Link href="/enroll" className="btn-cta-white"><i className="bi bi-pencil-square me-2" />Apply Now</Link>
              <Link href="/contact" className="btn-cta-outline"><i className="bi bi-telephone me-2" />Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
