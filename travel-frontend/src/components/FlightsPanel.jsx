import { useQuery } from "@tanstack/react-query";
import { api } from "../api/client";

export default function FlightsPanel({ cityId, flow = "all", airportId }) {
  const q = useQuery({
    queryKey: ["flightsByCity", cityId, flow],
    queryFn: async () => {
      if (!cityId) return [];
      const { data } = await api.get(`/cities/${cityId}/flights`, { params: { flow } });
      return Array.isArray(data) ? data : [];
    },
    enabled: !!cityId,
    refetchInterval: 30000,
  });

  if (!cityId)  return <section className="panel"><h2>Flights</h2><p>Select a city</p></section>;
  if (q.isLoading) return <section className="panel"><h2>Flights</h2><p>Loading…</p></section>;
  if (q.isError)   return <section className="panel"><h2>Flights</h2><p className="error">{q.error.message}</p></section>;

  let rows = q.data.map(f => ({
    id: f.id ?? null,
    number: f.flightNumber ?? "",
    type: f.type ?? "",
    status: f.status ?? "",
    airlineCode: f.airline?.code ?? "",
    airlineName: f.airline?.name ?? "",
    from: f.boardAirport?.name ?? "",
    to:   f.otherAirport?.name ?? "",
    gate: f.gate?.name ?? null,
    scheduled: f.scheduledTime ?? "",
    estimated: f.estimatedTime ?? "",
    remarks: f.remarks ?? "",
    boardAirportId: f.boardAirport?.id ?? null,
    otherAirportId: f.otherAirport?.id ?? null,
  }));

  if (airportId) {
    const aId = Number(airportId);
    rows = rows.filter(r => r.boardAirportId === aId || r.otherAirportId === aId);
  }

  return (
    <section className="panel">
      <h2>Flights</h2>
      {rows.length === 0 ? (
        <p>No flights.</p>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Flight</th><th>Airline</th><th>From → To</th><th>Gate</th>
                <th>Sched</th><th>Est</th><th>Status</th><th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.id ?? r.number}>
                  <td>{r.number}</td>
                  <td>{r.airlineCode || r.airlineName}</td>
                  <td>{r.from} → {r.to}</td>
                  <td>{r.gate ?? "TBD"}</td>
                  <td>{r.scheduled}</td>
                  <td>{r.estimated || "-"}</td>
                  <td>{r.status}</td>
                  <td>{r.remarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
