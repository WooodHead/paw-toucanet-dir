export function MissingPage() {
  return (
    <main className="pt-missing">
      <div className="pt-missing-box">
        <p className="pt-missing-code">404</p>
        <h1>Page not found</h1>
        <p>The page you requested does not exist on PawToucanet.</p>
        <a href="/" className="pt-btn-primary">Back to directory</a>
      </div>
    </main>
  );
}
