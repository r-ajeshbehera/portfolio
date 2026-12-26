export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" style={{ minHeight: "70vh", display: "grid", placeItems: "center", padding: "2rem", textAlign: "center" }}>
      <div>
        <h1>Page not found</h1>
        <p>This page doesn’t exist. The portfolio is all on one page.</p>
        <p><a href="/">Back to the portfolio</a></p>
      </div>
    </main>
  );
}
