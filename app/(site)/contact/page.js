import PageHeader from '@/components/PageHeader';
import ContactForm from '@/components/ContactForm';
import { getSettings } from '@/lib/settings';

export const metadata = { title: 'Contact Us' };

export default async function ContactPage() {
  const s = await getSettings();
  const social = [
    [s.school_facebook, 'fab fa-facebook-f', 'Facebook'],
    [s.school_twitter, 'fab fa-twitter', 'Twitter'],
    [s.school_youtube, 'fab fa-youtube', 'YouTube'],
  ].filter(([h]) => h);
  return (
    <>
      <PageHeader img="/img/carousel-2.jpg" title="Contact Us" crumbs={[{ label: 'Contact' }]} />
      <div className="container pb-5">
        <div className="row g-5">
          <div className="col-lg-4 wow fadeInUp" data-wow-delay="0.1s">
            <div className="contact-card h-100">
              <h4 className="text-white mb-4">Get In Touch</h4>
              <p><i className="fa fa-map-marker-alt me-3" />{s.school_address}</p>
              <p><i className="fa fa-phone-alt me-3" /><a href={`tel:${s.school_phone.replace(/\s/g, '')}`}>{s.school_phone}</a></p>
              <p><i className="fa fa-envelope me-3" /><a href={`mailto:${s.school_email}`}>{s.school_email}</a></p>
              <hr style={{ borderColor: 'rgba(255,255,255,.3)' }} />
              <p className="mb-1"><strong>Office Hours</strong></p>
              <p className="mb-0" style={{ whiteSpace: 'pre-line' }}>{s.office_hours}</p>
              <div className="d-flex pt-3 gap-2">
                {social.map(([href, icon, label]) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="btn btn-sm-square" aria-label={label}><i className={icon} /></a>
                ))}
              </div>
            </div>
          </div>
          <div className="col-lg-8 wow fadeInUp" data-wow-delay="0.2s">
            <h4 className="mb-4">Send Us a Message</h4>
            <ContactForm />
          </div>
        </div>
        <div className="row mt-5">
          <div className="col-12">
            <iframe
              className="w-100 rounded"
              style={{ height: 350, border: 0 }}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(`${s.school_address}, Zimbabwe`)}&z=14&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Map showing our location"
            />
          </div>
        </div>
      </div>
    </>
  );
}
