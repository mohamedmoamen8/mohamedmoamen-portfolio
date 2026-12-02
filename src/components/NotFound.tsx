import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <main className="wrap flex min-h-[80vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-mono text-sm text-accent">// 404</p>
      <h1 className="mt-4 text-[clamp(3rem,12vw,7rem)] font-bold leading-none tracking-tight">
        404
      </h1>
      <p className="mt-4 max-w-prose font-mono text-sm text-muted">
        page not found — just like my sleep schedule.
      </p>
      <Link to="/" className="btn btn-primary mt-8">
        ← back to safety
      </Link>
    </main>
  );
}