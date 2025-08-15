export function normalizeFlight(f = {}) {
  const airline = f.airline || {};
  const board   = f.boardAirport || {};
  const other   = f.otherAirport || {};
  const gate    = f.gate || {};

  return {
    id: f.id ?? null,
    number: f.flightNumber ?? "",
    type: f.type ?? "",
    status: f.status ?? "",
    airlineCode: airline.code ?? "",
    airlineName: airline.name ?? "",
    from: board.name ?? "",
    to: other.name ?? "",
    gate: gate.name ?? null,
    scheduled: f.scheduledTime ?? null,
    estimated: f.estimatedTime ?? null,
    remarks: f.remarks ?? "",
    boardAirportId: board.id ?? null,
    otherAirportId: other.id ?? null,
  };
}
