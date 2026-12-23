import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';

/** The questions as the panes of one window: unequal, with the heading in the first. */
export function Questions({ values }: { values: SiteValues }) {
  const items = values['questions.items'];
  if (!items.length) return null;
  return (
    <section id="questions" className="questions" aria-labelledby="questions-title">
      <h2 id="questions-title" className="display">
        <Emphasis text={values['questions.title']} />
      </h2>
      {items.map((item, i) => (
        <div className="questions__pane" key={i}>
          <h3>{item.question}</h3>
          <p>{item.answer}</p>
        </div>
      ))}
    </section>
  );
}
