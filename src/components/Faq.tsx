import type { FaqItem } from '../routes/pageData';

interface FaqProps {
  items: FaqItem[];
}

export function Faq({ items }: FaqProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-mint">
          FAQ
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-normal text-ink">
          Common questions
        </h2>
      </div>
      <div className="mt-8 divide-y divide-line rounded-lg border border-line bg-white">
        {items.map((item) => (
          <details key={item.question} className="group p-5">
            <summary className="cursor-pointer list-none text-base font-semibold text-ink">
              <span>{item.question}</span>
            </summary>
            <p className="mt-3 max-w-3xl leading-7 text-slate-600">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
