import { useQuery } from "@tanstack/react-query";
import { fetchAirportsByCity } from "../api/queries";

export default function AirportsPanel({ cityId, selectedAirportId, onSelect }) {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["airports", cityId],
    queryFn: () => fetchAirportsByCity(cityId),
    enabled: !!cityId,
  });

  return (
    <section className="panel">
      <h2>Airports</h2>
      {!cityId && <p>Select a city first</p>}
      {isLoading && <p>Loading airports…</p>}
      {isError && <p style={{ color: "crimson" }}>{error.message}</p>}
      <ul>
        {data?.map((a) => (
          <li key={a.id}>
            <button
              className={a.id === selectedAirportId ? "selected" : ""}
              onClick={() => onSelect(a.id)}
            >
              {a.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
