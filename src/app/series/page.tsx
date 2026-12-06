import Link from "next/link";

import { Container } from "@/components/shared/container";
import { getAllSeriesSummaries, type SeriesSummary } from "@/lib/content/articles";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Series",
  description: "Multi-part article series.",
  path: "/series",
});

export default function SeriesIndexPage() {
  const [latest, ...others] = getAllSeriesSummaries();

  return (
    <Container className="py-12 sm:py-16">
      <header className="max-w-2xl border-b border-border pb-8">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Series
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Multi-part articles meant to be read in order.
        </p>
      </header>
      {!latest ? (
        <p className="mt-12 border-y border-border py-12 text-center text-sm text-muted-foreground">
          No series published yet.
        </p>
      ) : (
        <>
          <section className="mt-8" aria-labelledby="latest-series-heading">
            <h2 id="latest-series-heading" className="sr-only">
              Latest series
            </h2>
            <LatestSeries series={latest} />
          </section>
          {others.length > 0 && (
            <section className="mt-12" aria-labelledby="all-series-heading">
              <h2
                id="all-series-heading"
                className="text-sm font-semibold uppercase tracking-wider text-muted-foreground"
              >
                More series
              </h2>
              <ul className="mt-4 flex flex-col gap-4">
                {others.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/series/${s.slug}`}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-border p-6 transition-colors hover:border-accent/40 hover:bg-surface"
                    >
                      <div>
                        <span className="inline-flex items-center rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
                          Serie
                        </span>
                        <h3 className="mt-3 text-lg font-semibold group-hover:text-accent">
                          {s.title}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {s.count} {s.count === 1 ? "Teil" : "Teile"}
                        </p>
                      </div>
                      <span className="shrink-0 text-sm font-semibold text-accent transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </Container>
  );
}

function LatestSeries({ series }: { series: SeriesSummary }) {
  const visible = series.parts.slice(0, 5);
  const hidden = series.parts.length - visible.length;

  return (
    <article className="group rounded-2xl border border-border bg-surface-elevated p-8">
      <span className="inline-flex items-center rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent-foreground">
        Neueste Serie
      </span>
      <span className="ml-2 text-xs text-muted-foreground">
        {series.count} {series.count === 1 ? "Teil" : "Teile"}
      </span>
      <h3 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
        <Link href={`/series/${series.slug}`} className="hover:text-accent">
          {series.title}
        </Link>
      </h3>
      <p className="mt-4 max-w-2xl text-base text-muted-foreground">
        {series.description}
      </p>
      <ol className="mt-6 flex max-w-2xl flex-col gap-1.5 text-sm text-muted-foreground">
        {visible.map((part, i) => (
          <li key={part.slug} className="flex gap-3">
            <span className="w-5 shrink-0 text-right font-semibold tabular-nums text-accent">
              {i + 1}
            </span>
            <Link href={`/blog/${part.slug}`} className="hover:text-accent">
              {part.title}
            </Link>
          </li>
        ))}
        {hidden > 0 && (
          <li className="pl-8">… und {hidden} weitere</li>
        )}
      </ol>
      <div className="mt-6">
        <Link
          href={`/series/${series.slug}`}
          className="text-sm font-semibold text-accent transition-transform group-hover:translate-x-0.5"
        >
          Serie lesen →
        </Link>
      </div>
    </article>
  );
}
