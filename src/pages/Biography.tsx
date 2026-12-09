import { biography } from '../data/biography';

/**
 * Prose, not a panel.
 *
 * The previous build wrapped this in a white card with a border and a shadow,
 * which is elevation doing no work: nothing is stacked on top of the text, so
 * the card only added a second rectangle for the eye to parse. Reading
 * measure, rhythm, and one hairline before the summary carry it instead.
 */
export default function Biography() {
  const [lead, ...rest] = biography.intro;

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="arrive">
        <h1 className="font-display text-[2rem] font-bold uppercase leading-[1.02] tracking-[-0.02em] sm:text-[2.75rem]">
          Biography
        </h1>
      </header>

      <div className="mt-10 sm:mt-12">
        <p className="text-[1.125rem] leading-[1.7] tracking-[-0.008em] text-[var(--color-silver)] sm:text-[1.25rem]">
          <strong className="font-semibold text-[var(--color-silver-bright)]">Yonathan Hary Hutagalung</strong>
          {lead.replace('Yonathan Hary Hutagalung', '')}
        </p>

        {rest.map((paragraph) => (
          <p
            key={paragraph}
            className="mt-6 text-[1.0625rem] leading-[1.75] text-[var(--color-silver)]"
          >
            {paragraph}
          </p>
        ))}

        <section className="mt-14 border-t border-[var(--color-gunmetal)] pt-10 sm:mt-16">
          <h2 className="font-display text-[1.375rem] font-semibold uppercase tracking-[-0.02em] text-[var(--color-silver-bright)] sm:text-[1.5rem]">
            {biography.profileSummaryHeading}
          </h2>
          <p className="mt-4 text-[1.0625rem] leading-[1.75] text-[var(--color-silver)]">
            {biography.profileSummary}
          </p>
        </section>
      </div>
    </div>
  );
}
