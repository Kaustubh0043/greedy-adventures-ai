import Link from "next/link";

export default function LegalPage({
  title,
  intro,
  updated,
  children,
}: {
  title: string;
  intro: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <main className="legal-page">
      <div className="legal-head">
        <p className="eyebrow">Greedy Adventures</p>
        <h1>{title}</h1>
        <p className="legal-intro">{intro}</p>
        <p className="legal-updated">Last updated: {updated}</p>
      </div>

      <aside className="legal-demo">
        <strong>About this reproduction</strong>
        <p>
          The policy below is the official Greedy Adventures policy text,
          reproduced for this independent assignment build. This build is not
          the live Greedy Adventures service: account, booking and callback
          records are stored in this project&apos;s own Supabase database and
          are not sent to Greedy Adventures. The live service&apos;s handling of
          your data is described by the official policy at{" "}
          <a href="https://greedyadventures.com/privacy">
            greedyadventures.com/privacy
          </a>
          .
        </p>
        <nav aria-label="Policies">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/cancellations">Cancellations</Link>
        </nav>
      </aside>

      <article className="legal-body">{children}</article>

      <p className="legal-foot">
        Source: the public Greedy Adventures policy pages, retrieved 7 December
        2026. Text is reproduced without inventing or changing company terms.
      </p>
    </main>
  );
}
