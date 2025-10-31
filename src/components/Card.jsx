import { useState } from "react";

export default function Card({ country }) {
  const { name, flags, capital, region, subregion, population, maps } = country;
  const [open, setOpen] = useState(false);
  const pop = new Intl.NumberFormat().format(population ?? 0);

  return (
    <article className="card">
      <div className="flag">
        <img
          src={flags?.svg || flags?.png}
          alt={flags?.alt || `${name?.common} flag`}
          loading="lazy"
        />
      </div>

      <div className="info">
        <div className="row">
          <h3 className="name">{name?.common}</h3>
          <button className="btn" onClick={() => setOpen((v) => !v)}>
            {open ? "Hide" : "Learn More"}
          </button>
        </div>

        {open && (
          <div className="meta">
            {capital?.length ? (
              <p><strong>Capital:</strong> {capital.join(", ")}</p>
            ) : null}
            <p>
              <strong>Region:</strong> {region}
              {subregion ? ` · ${subregion}` : ""}
            </p>
            <p><strong>Population:</strong> {pop}</p>
            {maps?.googleMaps && (
              <p>
                <a className="link" href={maps.googleMaps} target="_blank" rel="noreferrer">
                  View on Google Maps ↗
                </a>
              </p>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
