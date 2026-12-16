import Link from 'next/link';
import HeroCarousel from '@/components/HeroCarousel';
import EventCard from '@/components/EventCard';
import { getSettings, imageUrl } from '@/lib/settings';
import { coursesWithSettings } from '@/lib/courses';
import { getLatestEvents } from '@/lib/data';

// Old links saved in the Site Editor pointed at .html/.php pages.
function link(href) {
  const map = { 'about.html': '/about', 'courses.html': '/courses', 'courses.php': '/courses', 'enroll.php': '/enroll', 'contact.php': '/contact', 'events.php': '/news', 'gallery.php': '/gallery', 'index.html': '/' };
  const h = (href || '').trim();
  return map[h.replace(/^\//, '')] || h || '/';
}

export default async function HomePage() {
  const s = await getSettings();
  const courses = coursesWithSettings(s);
  const news = await getLatestEvents(3);
  const slides = [1, 2].map((k) => ({
    img: imageUrl(s[`slide${k}_img`], `/img/carousel-${k}.jpg`),
    tag: s[`slide${k}_tag`],
    title: s[`slide${k}_title`],
    text: s[`slide${k}_text`],
    btn1: s[`slide${k}_btn1_text`] ? { text: s[`slide${k}_btn1_text`], href: link(s[`slide${k}_btn1_link`]) } : null,
    btn2: s[`slide${k}_btn2_text`] ? { text: s[`slide${k}_btn2_text`], href: link(s[`slide${k}_btn2_link`]) } : null,
  })).filter((sl) => sl.title);
  const services = [1, 2, 3, 4].map((k) => ({ icon: s[`service${k}_icon`], title: s[`service${k}_title`], text: s[`service${k}_text`] })).filter((x) => x.title);

  return (
    <>
      <HeroCarousel slides={slides} />

      <section className="container-xxl py-5">
        <div className="container">
          <div className="row g-4">
            {services.map((sv, k) => (
              <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay={`${0.1 + k * 0.2}s`} key={k}>
                <div className="service-item text-center pt-3">
                  <div className="p-4">
                    <i className={`fa fa-3x ${sv.icon || 'fa-star'} text-primary mb-4`} />
                    <h5 className="mb-3">{sv.title}</h5>
                    <p className="mb-0">{sv.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-xxl py-5">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
              <div className="about-img h-100">
                <img src={imageUrl(s.about_img, '/img/about.jpg')} alt="Students training at Our Lady of Fatima VTC" />
              </div>
            </div>
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
              <h6 className="section-title bg-white text-start text-primary pe-3">About Us</h6>
              <h2 className="mb-4">{s.home_about_title}</h2>
              <p className="mb-4">{s.home_about_text1}</p>
              <p className="mb-4">{s.home_about_text2}</p>
              <div className="row gy-2 gx-4 mb-4">
                {services.map((sv, k) => (
                  <div className="col-sm-6" key={k}><p className="mb-0"><i className="fa fa-arrow-right text-primary me-2" />{sv.title}</p></div>
                ))}
              </div>
              <Link className="btn btn-primary py-3 px-5 mt-2" href="/about">Read More</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5" style={{ background: 'var(--light-bg)' }}>
        <div className="container py-3">
          <div className="text-center mb-5">
            <h6 className="section-title bg-transparent text-center text-primary px-3">Courses</h6>
            <h2 className="mb-2">Our Vocational Courses</h2>
            <p className="text-muted mb-0">Hands-on training with experienced instructors and a recognised certificate.</p>
          </div>
          <div className="row g-4">
            {courses.map((c) => (
              <div className="col-lg-3 col-md-4 col-sm-6 wow fadeInUp" key={c.slug}>
                <div className="course-mini">
                  <img src={c.img} alt="" loading="lazy" />
                  <div className="body">
                    <h5>{c.title}</h5>
                    <p>{c.desc}</p>
                    <Link href={`/courses#${c.anchor}`} className="btn btn-sm btn-outline-primary align-self-start">Learn more</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link href="/courses" className="btn btn-primary py-3 px-5 me-2 mb-2">View All Courses</Link>
            <Link href="/enroll" className="btn btn-accent py-3 px-5 mb-2">Enroll Now</Link>
          </div>
        </div>
      </section>

      {news.length > 0 && (
        <section className="container py-5 latest-news">
          <div className="text-center mb-5">
            <h6 className="section-title bg-white text-center text-primary px-3">Latest</h6>
            <h2>News &amp; Updates</h2>
          </div>
          <div className="row g-4">
            {news.map((ev) => (
              <div className="col-md-4" key={ev.id}><EventCard ev={ev} /></div>
            ))}
          </div>
          <div className="text-center mt-4">
            <Link href="/news" className="btn btn-outline-primary px-4">All News &amp; Updates</Link>
          </div>
        </section>
      )}
    </>
  );
}
