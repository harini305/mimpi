import Link from 'next/link';

export const metadata = { title: 'Page not found | Mimpi Resorts Bali' };

export default function NotFound() {
  return (
    <main className="not-found">
      <img src="/images/logo-mimpi.png" alt="Mimpi Resort" width="77" height="98" />
      <h1>This page drifted out to sea</h1>
      <p>The page you are looking for has moved. Everything about our two resorts is now on one page.</p>
      <div className="btn-row">
        <Link className="btn btn-gold" href="/" prefetch={false}>Back to Mimpi Resorts</Link>
        <Link className="btn btn-ghost" href="/#book" prefetch={false}>Check rates</Link>
      </div>
    </main>
  );
}
