import PageHeader from '@/components/PageHeader';

export const metadata = { title: 'Our Team' };

// Names below are still the template's examples: replace them with the real
// instructors (and photos in public/img) before linking this page anywhere.
const TEAM = [
  { img: '/img/team-1.jpg', name: 'Jane Doe', role: 'Senior Instructor' },
  { img: '/img/team-2.jpg', name: 'John Smith', role: 'Instructor' },
  { img: '/img/team-3.jpg', name: 'Mary Jane', role: 'Instructor' },
  { img: '/img/team-4.jpg', name: 'Peter Pan', role: 'Instructor' },
];

export default function TeamPage() {
  return (
    <>
      <PageHeader title="Our Team" crumbs={[{ label: 'Team' }]} />
      <section className="container-xxl py-5">
        <div className="container">
          <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
            <h6 className="section-title bg-white text-center text-primary px-3">Instructors</h6>
            <h2 className="mb-5">Expert Instructors</h2>
          </div>
          <div className="row g-4">
            {TEAM.map((t, k) => (
              <div className="col-lg-3 col-md-6 col-sm-6 wow fadeInUp" data-wow-delay={`${0.1 * (k + 1)}s`} key={t.name}>
                <div className="team-item">
                  <div className="overflow-hidden"><img className="img-fluid" src={t.img} alt={t.name} /></div>
                  <div className="text-center p-4">
                    <h5 className="mb-0">{t.name}</h5>
                    <small className="text-muted">{t.role}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
