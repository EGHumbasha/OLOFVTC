import Link from 'next/link';

export default function PageHeader({ title, crumbs = [], img = '/img/carousel-1.jpg', intro }) {
  return (
    <header className="page-head">
      <div className="container">
        <div className="row align-items-end">
          <div className="col-lg-8 page-head-text">
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb">
                <li className="breadcrumb-item"><Link href="/">Home</Link></li>
                {crumbs.map((c, i) =>
                  c.href ? (
                    <li className="breadcrumb-item" key={i}><Link href={c.href}>{c.label}</Link></li>
                  ) : (
                    <li className="breadcrumb-item active" aria-current="page" key={i}>{c.label}</li>
                  )
                )}
              </ol>
            </nav>
            <h1>{title}</h1>
            {intro && <p className="page-head-intro">{intro}</p>}
          </div>
          <div className="col-lg-4 d-none d-lg-block">
            <div className="page-head-arch arch"><img src={img} alt="" /></div>
          </div>
        </div>
      </div>
    </header>
  );
}
