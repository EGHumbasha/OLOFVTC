import Link from 'next/link';
import NewsletterForm from './NewsletterForm';

export default function Footer({ s, photos }) {
  const social = [
    { href: s.school_facebook, icon: 'fab fa-facebook-f', label: 'Facebook', bg: '#ff8c00' },
    { href: s.school_twitter, icon: 'fab fa-twitter', label: 'Twitter', bg: '#005f99' },
    { href: s.school_youtube, icon: 'fab fa-youtube', label: 'YouTube', bg: '#005f99' },
  ].filter((x) => x.href);
  return (
    <footer className="container-fluid bg-dark text-light footer pt-5 mt-5">
      <div className="container py-5">
        <div className="row g-5">
          <div className="col-lg-3 col-md-6">
            <h4 className="mb-3">Quick Links</h4>
            <Link className="btn btn-link text-light" href="/about">About Us</Link>
            <Link className="btn btn-link text-light" href="/courses">Our Courses</Link>
            <Link className="btn btn-link text-light" href="/contact">Contact Us</Link>
            <Link className="btn btn-link text-light" href="/privacy">Privacy Policy</Link>
            <Link className="btn btn-link text-light" href="/terms">Terms &amp; Conditions</Link>
            <Link className="btn btn-link text-light" href="/faq">FAQs &amp; Help</Link>
          </div>
          <div className="col-lg-3 col-md-6">
            <h4 className="mb-3">Contact</h4>
            <p><i className="fa fa-map-marker-alt me-3" />{s.school_address}</p>
            <p><i className="fa fa-phone-alt me-3" /><a className="text-light text-decoration-none" href={`tel:${s.school_phone.replace(/\s/g, '')}`}>{s.school_phone}</a></p>
            <p><i className="fa fa-envelope me-3" /><a className="text-light text-decoration-none" href={`mailto:${s.school_email}`}>{s.school_email}</a></p>
            <div className="d-flex pt-2">
              {social.map((x) => (
                <a key={x.label} className="btn btn-sm-square me-2" style={{ background: x.bg }} href={x.href} target="_blank" rel="noopener noreferrer" aria-label={x.label}>
                  <i className={x.icon} style={{ color: '#fff' }} />
                </a>
              ))}
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <h4 className="mb-3">Gallery</h4>
            <div className="row g-2 pt-2">
              {photos.slice(0, 6).map((p, i) => (
                <div className="col-4" key={i}>
                  <Link href="/gallery"><img className="gallery-thumb bg-light p-1" src={p} alt="" loading="lazy" /></Link>
                </div>
              ))}
            </div>
            <Link href="/gallery" className="btn btn-sm btn-outline-light mt-3">View Gallery</Link>
          </div>
          <div className="col-lg-3 col-md-6">
            <h4 className="mb-3">Newsletter</h4>
            <p>Subscribe to get updates on new courses and events.</p>
            <NewsletterForm />
          </div>
        </div>
      </div>
      <div className="container">
        <div className="copyright">
          <div className="row">
            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
              &copy; {new Date().getFullYear()} <Link className="border-bottom text-primary" href="/">{s.school_name}</Link>. All Rights Reserved.
            </div>
            <div className="col-md-6 text-center text-md-end">
              <div className="footer-menu">
                <Link className="text-light" href="/">Home</Link>
                <Link className="text-light" href="/contact">Help</Link>
                <Link className="text-light" href="/faq">FAQ</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
