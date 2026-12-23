import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** Neighborhoods as one large run of names, each with a thing to check, set in the haze above the marsh. */
export function Streets({ values }: { values: SiteValues }) {
  const image = values['streets.image'];
  return (
    <section id="streets" className="streets" aria-labelledby="streets-title">
      <h2 id="streets-title">
        <Emphasis text={values['streets.title']} />
      </h2>
      <ul role="list">
        {values['streets.items'].map((item, i) => (
          <li key={i}>
            <h3>{item.name}</h3>
            <p>{item.note}</p>
          </li>
        ))}
      </ul>
      {image && <Photo image={image} sizes="(min-width: 700px) 100vw, 190vw" className="streets__photo" />}
    </section>
  );
}
