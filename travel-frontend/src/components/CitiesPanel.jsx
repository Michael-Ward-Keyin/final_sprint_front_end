import { useQuery } from "@tanstack/react-query";
import { fetchCities } from "../api/queries";

export default function CitiesPanel({ selectedCityId, onSelect }) {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["cities"],
    queryFn: fetchCities,
  });

  return (
    <section className="panel">
      <h2>Cities</h2>
      {isLoading && <p>Loading cities…</p>}
      {isError && <p style={{ color: "crimson" }}>{error.message}</p>}
      <ul>
        {data?.map((c) => (
          <li key={c.id}>
            <button
              className={c.id === selectedCityId ? "selected" : ""}
              onClick={() => onSelect(c.id)}
            >
              {c.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
