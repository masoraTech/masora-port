export default function Loading() {
  return (
    <main className="page-loading" aria-busy="true">
      <span className="loading-cursor" aria-hidden="true" />
      <span className="sr-only" role="status">Chargement</span>
    </main>
  );
}
