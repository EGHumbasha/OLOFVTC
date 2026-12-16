import Link from 'next/link';

export default function PageHeader({ title, crumbs = [] }) {
  return (
    <div className="container-fluid bg-primary py-5 mb-5 page-header">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10 text-center">
            <h1 className="display-3 text-white animated slideInDown">{title}</h1>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb justify-content-center">
                <li className="breadcrumb-item"><Link className="text-white" href="/">Home</Link></li>
                {crumbs.map((c, i) =>
                  c.href ? (
                    <li className="breadcrumb-item" key={i}><Link className="text-white" href={c.href}>{c.label}</Link></li>
                  ) : (
                    <li className="breadcrumb-item text-white active" aria-current="page" key={i}>{c.label}</li>
                  )
                )}
              </ol>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
