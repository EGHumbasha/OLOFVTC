import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { getSettings, imageUrl } from '@/lib/settings';

export const metadata = { title: 'About Us' };

const HISTORY = [
  ['1998 — Foundation', 'Our Lady of Fatima Vocational Training Centre was established to offer practical skills training to youth and women in the local community.'],
  ['2005 — Program Expansion', 'The centre expanded its programs to include catering, bakery studies, and cutting & designing in response to community demand.'],
  ['2015 — Facilities Upgrade', 'Major investment in modern workshops, computer labs, and a resource centre improved the quality of hands-on instruction.'],
  ['2023 — Community Partnerships', 'Partnered with local businesses and NGOs to support internships, placements, and community outreach projects.'],
];

const TESTIMONIALS = [
  ['The hands-on training I received changed my life — I can now run a bakery and provide for my family.', 'Rudo M., Bakery Graduate'],
  ['Teachers here challenge and support you. The internships led me to a job at a local hotel.', 'Tendai K., Catering Graduate'],
  ['I learned practical sewing and design skills. I now sell my own clothing locally.', 'Nyasha P., Cutting & Designing Graduate'],
];

function Person({ img, name, role, delay }) {
  return (
    <div className="col-sm-6 col-md-4 text-center leadership-card wow fadeInUp" data-wow-delay={delay}>
      {img ? <img src={img} alt={name || role} /> : <span className="avatar" aria-hidden="true"><i className="bi bi-person" /></span>}
      <h6>{name || ' '}</h6>
      <span>{role}</span>
    </div>
  );
}

export default async function AboutPage() {
  const s = await getSettings();
  const principalImg = imageUrl(s.principal_img);
  return (
    <>
      <PageHeader img="/img/cat-4.jpg" title="About Us" crumbs={[{ label: 'About Us' }]} />

      <section className="container-xxl py-5">
        <div className="container wow fadeInUp" data-wow-delay="0.1s">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5">
              <div className="arch-frame">
                <div className="arch about-arch"><img src={imageUrl(s.about_img, '/img/about.jpg')} alt="Our Lady of Fatima Vocational Training Centre" /></div>
              </div>
            </div>
            <div className="col-lg-7">
              <p className="section-title">{s.about_subtitle}</p>
              <h2 className="mb-4">{s.about_title}</h2>
              <p className="mb-3">{s.about_text1}</p>
              <p className="mb-3">{s.about_text2}</p>
              <div className="row gy-2 gx-4 mb-4 feature-list">
                {['Qualified Instructors', 'Hands-On Training', 'Modern Facilities', 'Career Guidance'].map((f) => (
                  <div className="col-sm-6" key={f}><p><i className="fa fa-check-circle me-2" />{f}</p></div>
                ))}
              </div>
              <Link className="btn btn-primary py-3 px-5 mt-2" href="/courses">Explore Courses</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="row g-4">
          {[
            ['fa-bullseye', 'Our Mission', s.mission_text],
            ['fa-eye', 'Our Vision', s.vision_text],
            ['fa-heart', 'Our Core Values', s.values_text],
          ].map(([icon, title, text], k) => (
            <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay={`${0.1 + k * 0.2}s`} key={title}>
              <div className="info-card text-center">
                <i className={`fa ${icon} fa-3x text-primary mb-3`} />
                <h5>{title}</h5>
                <p className="mb-0">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container py-4">
        <div className="row g-4">
          <div className="col-lg-8">
            <h3 className="text-primary">Our History</h3>
            <p className="text-muted">A short history of Our Lady of Fatima Vocational Training Centre and its journey toward community impact and skills development.</p>
            <div className="timeline">
              {HISTORY.map(([h, p]) => (
                <div className="timeline-item" key={h}>
                  <div className="dot" />
                  <h6>{h}</h6>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-4">
            <div className="info-card">
              <h5>Why Choose Our Lady of Fatima Vocational Training Centre?</h5>
              <ul className="list-unstyled mt-3 mb-0">
                {['Practical, employer-relevant training', 'Student-centered learning & mentorship', 'Strong Christian values and ethical formation', 'Linkages with local industry for placements', 'Flexible short courses and full programs'].map((x) => (
                  <li className="mb-2" key={x}><i className="fa fa-check text-accent me-2" />{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-4">
        <div className="row g-4">
          <div className="col-lg-6">
            <div className="info-card">
              <h5>Accreditation &amp; Partnerships</h5>
              <p>Our Lady of Fatima Vocational Training Centre is committed to high standards of teaching and learning. We are registered with relevant national training authorities and maintain working relationships with local businesses, churches, and NGOs to ensure our curriculum remains relevant and provides real pathways to employment.</p>
              <p className="mb-0"><strong>Key Partners:</strong> Local industry partners, community churches, microfinance institutions, and development NGOs.</p>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="info-card">
              <h5>Achievements &amp; Impact</h5>
              <p>Over the years, we have:</p>
              <ul>
                <li>Trained hundreds of graduates now running small enterprises.</li>
                <li>Supported job placements and internships with local employers.</li>
                <li>Hosted community outreach and skills days benefiting neighboring areas.</li>
              </ul>
              <p className="mb-0">We continuously document graduate success stories and track outcomes to improve our programs.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="row align-items-center g-4">
          <div className="col-lg-4 text-center wow fadeInUp" data-wow-delay="0.1s">
            {principalImg ? (
              <img src={principalImg} className="principal-photo" alt={s.principal_name} />
            ) : (
              <span className="leadership-card"><span className="avatar" style={{ width: 180, height: 180, fontSize: '4rem' }} aria-hidden="true"><i className="bi bi-person" /></span></span>
            )}
          </div>
          <div className="col-lg-8 wow fadeInUp" data-wow-delay="0.3s">
            <h4 className="text-primary">Message from the Principal</h4>
            <p className="text-muted">&ldquo;{s.principal_message}&rdquo;</p>
            <p className="mb-0"><strong>{s.principal_name}</strong><br /><small>{s.principal_title}</small></p>
          </div>
        </div>
      </section>

      <section className="container py-4">
        <div className="text-center mb-4">
          <h3 className="text-primary">Our Leadership Team</h3>
          <p className="text-muted">Committed to professional formation, pastoral care, and strategic stewardship.</p>
        </div>
        <div className="row g-4 justify-content-center">
          <Person img={principalImg} name={s.principal_name} role="Principal" delay="0.1s" />
          <Person img={imageUrl(s.deputy_img)} name={s.deputy_name} role="Deputy Principal" delay="0.2s" />
          <Person img={imageUrl(s.administrator_img)} name={s.administrator_name} role="Administrator" delay="0.3s" />
        </div>
      </section>

      <section className="container py-4">
        <div className="impact-section text-center wow fadeInUp" data-wow-delay="0.2s">
          <h2>Community Impact</h2>
          <p>We are proud to have supported students who have become entrepreneurs, skilled artisans, and trustworthy employees. Through outreach, training camps, and partnerships with local businesses, Our Lady of Fatima Vocational Training Centre contributes to local economic development and social upliftment.</p>
          <p className="mb-0">Our graduates serve as living testimonies of the transformation that quality skills training can bring.</p>
        </div>
      </section>

      <section className="container py-5">
        <div className="text-center mb-4">
          <h3 className="text-primary">Student Testimonials</h3>
          <p className="text-muted">Real stories from our learners and graduates.</p>
        </div>
        <div className="row g-4">
          {TESTIMONIALS.map(([q, a], k) => (
            <div className="col-md-4 wow fadeInUp" data-wow-delay={`${0.1 + k * 0.2}s`} key={a}>
              <div className="testimonial">
                <p className="quote">&ldquo;{q}&rdquo;</p>
                <p className="author">— {a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container pb-3">
        <div className="info-card text-center">
          <h4 className="text-primary">Ready to start your journey?</h4>
          <p className="mb-3">Enroll today at Our Lady of Fatima Vocational Training Centre and take the first step toward practical skills and a brighter future.</p>
          <Link className="btn btn-accent py-3 px-5" href="/enroll">Apply Now</Link>
        </div>
      </section>
    </>
  );
}
