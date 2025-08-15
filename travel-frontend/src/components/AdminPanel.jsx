import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../api/client";

import "./AdminPanel.css";

export default function AdminPanel() {
  console.log("AdminPanel mounted");

  const [form, setForm] = useState({
    flightNumber: "",
    type: "DEPARTURE",
    status: "SCHEDULED",
    airlineId: "",
    aircraftId: "",
    boardAirportId: "",
    otherAirportId: "",
    gateId: "",
    scheduledTime: "",
    estimatedTime: "",
    remarks: "",
  });

  function toLocalIsoNoZ(s) {
    if (!s) return null;               
    return s.length === 16 ? s + ":00" 
                           : s;        
  }

  const airlinesQ  = useQuery({
    queryKey: ["airlines"],
    queryFn: async () => (await api.get("/airlines")).data,
  });
  const aircraftsQ = useQuery({
    queryKey: ["aircrafts"],
    queryFn: async () => (await api.get("/aircrafts")).data,
  });
  const airportsQ  = useQuery({
    queryKey: ["airports"],
    queryFn: async () => (await api.get("/airports")).data,
  });
  const gatesQ     = useQuery({
    queryKey: ["gates"],
    queryFn: async () => (await api.get("/gates")).data,
  });

  function update(name, value) {
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const payload = {
        flightNumber: form.flightNumber,
        type: form.type,
        status: form.status,
        airlineId: form.airlineId ? Number(form.airlineId) : null,
        aircraftId: form.aircraftId ? Number(form.aircraftId) : null,
        boardAirportId: form.boardAirportId ? Number(form.boardAirportId) : null,
        otherAirportId: form.otherAirportId ? Number(form.otherAirportId) : null,
        gateId: form.gateId ? Number(form.gateId) : null, // optional
        scheduledTime: toLocalIsoNoZ(form.scheduledTime),
        estimatedTime: toLocalIsoNoZ(form.estimatedTime),
        remarks: form.remarks || null,
      };
      await api.post("/flights", payload);
      alert("Flight created!");
    } catch (err) {
      console.error(err);
      alert("Failed to create flight. Check console/network.");
    }
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Admin • Create Flight</h2>

      <section style={{ marginBottom: 12 }}>
        <Status label="Airlines"  q={airlinesQ} />
        <Status label="Aircrafts" q={aircraftsQ} />
        <Status label="Airports"  q={airportsQ} />
        <Status label="Gates"     q={gatesQ} />
      </section>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 8, maxWidth: 520 }}>
        <label>
          Flight #
          <input
            value={form.flightNumber}
            onChange={e => update("flightNumber", e.target.value)}
            required
          />
        </label>

        <label>
          Type
          <select value={form.type} onChange={e => update("type", e.target.value)}>
            <option value="DEPARTURE">Departure</option>
            <option value="ARRIVAL">Arrival</option>
          </select>
        </label>

        <label>
          Status
          <select value={form.status} onChange={e => update("status", e.target.value)}>
            <option value="SCHEDULED">Scheduled</option>
            <option value="BOARDING">Boarding</option>
            <option value="DELAYED">Delayed</option>
            <option value="DEPARTED">Departed</option>
            <option value="EN_ROUTE">En Route</option>
            <option value="LANDED">Landed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </label>

        <label>
          Airline
          <select
            value={form.airlineId}
            onChange={e => update("airlineId", e.target.value)}
            disabled={airlinesQ.isLoading || airlinesQ.isError}
            required
          >
            <option value="">— choose —</option>
            {Array.isArray(airlinesQ.data) &&
              airlinesQ.data.map(a => (
                <option key={a.id} value={a.id}>
                  {a.name} ({a.code})
                </option>
              ))}
          </select>
        </label>

        <label>
          Aircraft
          <select
            value={form.aircraftId}
            onChange={e => update("aircraftId", e.target.value)}
            disabled={aircraftsQ.isLoading || aircraftsQ.isError}
            required
          >
            <option value="">— choose —</option>
            {Array.isArray(aircraftsQ.data) &&
              aircraftsQ.data.map(a => (
                <option key={a.id} value={a.id}>
                  {a.model}
                </option>
              ))}
          </select>
        </label>

        <label>
          From / Board Airport
          <select
            value={form.boardAirportId}
            onChange={e => update("boardAirportId", e.target.value)}
            disabled={airportsQ.isLoading || airportsQ.isError}
            required
          >
            <option value="">— choose —</option>
            {Array.isArray(airportsQ.data) &&
              airportsQ.data.map(a => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
          </select>
        </label>

        <label>
          To / Other Airport
          <select
            value={form.otherAirportId}
            onChange={e => update("otherAirportId", e.target.value)}
            disabled={airportsQ.isLoading || airportsQ.isError}
            required
          >
            <option value="">— choose —</option>
            {Array.isArray(airportsQ.data) &&
              airportsQ.data.map(a => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
          </select>
        </label>

        <label>
          Gate (optional)
          <select
            value={form.gateId}
            onChange={e => update("gateId", e.target.value)}
            disabled={gatesQ.isLoading || gatesQ.isError}
          >
            <option value="">— none —</option>
            {Array.isArray(gatesQ.data) &&
              gatesQ.data.map(g => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
          </select>
        </label>

        <label>
          Scheduled (local)
          <input
            type="datetime-local"
            value={form.scheduledTime}
            onChange={e => update("scheduledTime", e.target.value)}
          />
        </label>

        <label>
          Estimated (local)
          <input
            type="datetime-local"
            value={form.estimatedTime}
            onChange={e => update("estimatedTime", e.target.value)}
          />
        </label>

        <label>
          Remarks
          <input
            value={form.remarks}
            onChange={e => update("remarks", e.target.value)}
          />
        </label>

        <button type="submit">Create Flight</button>
      </form>
    </div>
  );
}

function Status({ label, q }) {
  if (q.isLoading) return <div>{label}: loading…</div>;
  if (q.isError)   return <div style={{ color: "crimson" }}>{label}: failed to load</div>;
  if (Array.isArray(q.data)) return <div>{label}: {q.data.length} loaded</div>;
  return <div>{label}: 0</div>;
}
