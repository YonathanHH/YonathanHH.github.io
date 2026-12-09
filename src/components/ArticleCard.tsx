import { Article } from '../data/articles';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * Article index row.
 *
 * A full-width row rather than a third card in a grid, on purpose: the
 * featured-projects grouping on the home page is already an asymmetric grid,
 * and two card grids on one site is the repetition the reader stops seeing.
 * The whole row is the link, so the click target is the row and not a word.
 */
export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="reveal group surface-card mt-4 p-5 sm:p-6">
      <Link
        to={`/articles/${article.id}`}
        className="grid grid-cols-1 items-start gap-5 md:grid-cols-[minmax(0,1fr)_17rem] md:gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]"
      >
        <div className="order-2 md:order-1">
          <p className="flex items-center gap-3 font-ui text-xs uppercase tracking-[0.1em] text-[var(--color-steel)]">
            <span>{article.date}</span>
            <span>{article.readTime}</span>
          </p>

          <h2 className="mt-3 font-display text-[1.375rem] font-semibold uppercase leading-[1.2] tracking-[-0.01em] text-balance text-[var(--color-silver-bright)] sm:text-[1.625rem]">
            {article.title}
          </h2>

          <p className="mt-3 max-w-[62ch] text-[0.9375rem] leading-[1.65] text-[var(--color-silver)]">
            {article.summary}
          </p>

          <span className="mt-5 inline-flex items-center gap-1.5 font-ui text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-silver)] transition-colors duration-200 group-hover:text-[var(--color-silver-bright)]">
            Read article
            <ArrowRight
              size={14}
              strokeWidth={2}
              aria-hidden="true"
              className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            />
          </span>
        </div>

        <div className="order-1 aspect-[2/1] w-full overflow-hidden rounded-[4px] border border-[var(--color-gunmetal)] bg-[var(--color-latveria)] md:order-2">
          <img
            src={article.image}
            alt=""
            width={640}
            height={320}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            referrerPolicy="no-referrer"
          />
        </div>
      </Link>
    </article>
  );
}
