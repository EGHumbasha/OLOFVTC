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

      <section className="pillars" aria-label="Why study with us">
        <div className="container">
          <div className="row g-0">
            {services.map((sv, k) => (
              <div className="col-lg-3 col-sm-6" key={k}>
                <div className="pillar">
                  <span className="pillar-icon"><i className={`fa ${sv.icon || 'fa-star'}`} /></span>
                  <h2 className="h6">{sv.title}</h2>
                  <p>{sv.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5">
              <div className="arch-frame">
                <div className="arch about-arch"><img src={imageUrl(s.about_img, '/img/about.jpg')} alt="Students training at Our Lady of Fatima VTC" /></div>
              </div>
            </div>
            <div className="col-lg-7">
              <p className="section-title">About Us</p>
              <h2 className="display-title">{s.home_about_title}</h2>
              <p className="prose">{s.home_about_text1}</p>
              <p className="prose">{s.home_about_text2}</p>
              <ul className="ticks">
                {services.map((sv, k) => <li key={k}>{sv.title}</li>)}
              </ul>
              <Link className="btn btn-primary btn-lg" href="/about">Read More</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="band band-sky">
        <div className="container">
          <div className="band-head">
            <div>
              <p className="section-title">Courses</p>
              <h2 className="display-title">Our Vocational Courses</h2>
              <p className="prose mb-0">Hands-on training with experienced instructors and a recognised certificate.</p>
            </div>
            <Link href="/courses" className="btn btn-outline-primary">View All Courses</Link>
          </div>
          <div className="row g-4">
            {courses.map((c) => (
              <div className="col-xl-3 col-lg-4 col-sm-6" key={c.slug}>
                <Link href={`/courses#${c.anchor}`} className="course-tile">
                  <span className="course-tile-img" style={c.img ? undefined : { background: c.color }}>{c.img ? <img src={c.img} alt="" loading="lazy" /> : <i className={`fas ${c.icon} no-photo`} aria-hidden="true" />}</span>
                  <span className="course-tile-body">
                    <span className="course-tile-icon" style={{ background: c.color }}><i className={`fas ${c.icon}`} /></span>
                    <span className="h5 d-block">{c.title}</span>
                    <span className="course-tile-desc">{c.desc}</span>
                    <span className="course-tile-more">Learn more</span>
                  </span>
                </Link>
              </div>
            ))}
          </div>
          <div className="enroll-strip">
            <p className="mb-0">Ready to start? Applications are open.</p>
            <Link href="/enroll" className="btn btn-accent btn-lg">Enroll Now</Link>
          </div>
        </div>
      </section>

      {news.length > 0 && (
        <section className="band latest-news">
          <div className="container">
            <div className="band-head">
              <div>
                <p className="section-title">Latest</p>
                <h2 className="display-title">News &amp; Updates</h2>
              </div>
              <Link href="/news" className="btn btn-outline-primary">All News &amp; Updates</Link>
            </div>
            <div className="row g-4">
              {news.map((ev) => (
                <div className="col-md-4" key={ev.id}><EventCard ev={ev} /></div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
