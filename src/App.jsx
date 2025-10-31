import { useEffect, useState } from "react";
import Card from "./components/Card.jsx";

const API = "https://restcountries.com/v3.1/name/";
const FIELDS =
  "?fields=name,flags,capital,region,subregion,population,cca2,cca3,maps";

export default function App() {
  const [q, setQ] = useState("");
  const [debounced, setDebounced] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  // debounce the search text
  useEffect(() => {
    const id = setTimeout(() => setDebounced(q.trim()), 400);
    return () => clearTimeout(id);
  }, [q]);

  // fetch on debounced query
  useEffect(() => {
    let ignore = false;
    async function run() {
      if (!debounced) {
        setData([]);
        setErr("");
        return;
      }
      setLoading(true);
      setErr("");
      try {
        const res = await fetch(`${API}${encodeURIComponent(debounced)}${FIELDS}`);
        if (!res.ok) {
          if (res.status === 404) {
            if (!ignore) {
              setData([]);
              setErr("No countries found. Try another search.");
            }
            return;
          }
          throw new Error(`HTTP ${res.status}`);
        }
        const json = await res.json();
        if (!ignore) setData(Array.isArray(json) ? json : []);
      } catch (e) {
        if (!ignore) setErr(e.message || "Something went wrong.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    run();
    return () => (ignore = true);
  }, [debounced]);

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">A Web Page</div>
        <input
          className="search"
          placeholder="https://  (type here to search countries: e.g., ind, can, united)"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </header>

      <main className="container">
        {loading && <p className="muted">Loading…</p>}
        {!loading && err && <p className="error">{err}</p>}

        <section className="grid">
          {data.map((c) => (
            <Card key={c.cca3} country={c} />
          ))}
        </section>

        {!loading && !err && data.length === 0 && (
          <p className="muted center">
            Start typing a country name… try <b>ind</b>, <b>can</b>, or <b>united</b>.
          </p>
        )}
      </main>
    </div>
  );
}
