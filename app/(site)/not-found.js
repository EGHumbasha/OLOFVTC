import Link from 'next/link';
import PageHeader from '@/components/PageHeader';

export const metadata = { title: 'Page Not Found' };

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page Not Found" crumbs={[{ label: '404' }]} />
      <div className="container-xxl pb-5">
        <div className="container text-center">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <i className="bi bi-exclamation-triangle display-1 text-primary" />
              <h2 className="display-1">404</h2>
              <h3 className="mb-4">Page Not Found</h3>
              <p className="mb-4">Sorry, we couldn&rsquo;t find that page. It may have moved — try the home page or our courses.</p>
              <Link className="btn btn-primary rounded-pill py-3 px-5 me-2 mb-2" href="/">Go Back To Home</Link>
              <Link className="btn btn-outline-primary rounded-pill py-3 px-5 mb-2" href="/courses">See Our Courses</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
