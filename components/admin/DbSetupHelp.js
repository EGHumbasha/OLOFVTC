// Shown on the admin sign-in page until a database is connected.
export default function DbSetupHelp() {
  return (
    <div className="setup-help text-start">
      <p className="fw-semibold mb-2"><i className="bi bi-database-exclamation me-1 text-warning" />The website is not connected to a database yet</p>
      <p className="small text-muted mb-2">Sign-in, news, the gallery and the forms need one. To connect it, in <a href="https://vercel.com/dashboard" target="_blank" rel="noopener">Vercel</a>:</p>
      <ol className="small mb-2 ps-3">
        <li>Open this project and click the <strong>Storage</strong> tab.</li>
        <li>Click <strong>Create Database</strong> (or <strong>Connect Database</strong>), choose <strong>Neon</strong> (Serverless Postgres) and follow the steps. Make sure <strong>Production</strong> is ticked when it asks which environments to connect.</li>
        <li>Also add <strong>Blob</strong> the same way, for photos.</li>
        <li>In <strong>Settings → Environment Variables</strong>, add <code>ADMIN_EMAIL</code> and <code>ADMIN_PASSWORD</code> (8+ characters) for your first sign-in.</li>
        <li>Go to <strong>Deployments</strong>, click <strong>⋯</strong> on the latest one and choose <strong>Redeploy</strong>. New settings only work after a redeploy.</li>
      </ol>
      <p className="small text-muted mb-0">Then reload this page: the sign-in form appears here.</p>
    </div>
  );
}
