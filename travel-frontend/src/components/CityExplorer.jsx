import React, { useState, Suspense, lazy } from "react";
import PanelBoundary from "../components/PanelBoundary";

const CitiesPanel   = lazy(() => import("../components/CitiesPanel"));
const AirportsPanel = lazy(() => import("../components/AirportsPanel"));
const FlightsPanel  = lazy(() => import("../components/FlightsPanel")); // see C below

export default function CityExplorer() {
  const [cityId, setCityId]       = useState(null);
  const [airportId, setAirportId] = useState("");
  const [flow, setFlow]           = useState("all"); // all|departures|arrivals

  return (
    <div className="layout" style={{ display:"grid", gridTemplateColumns:"320px 1fr", gap:16, padding:16 }}>
      <aside style={{ display:"grid", gap:12 }}>
        {/* Debug panel stays even if others fail */}
        <div className="panel" style={{ padding:12, border:"1px solid var(--border)", borderRadius:8 }}>
          <h2 style={{ margin:0 }}>Debug</h2>
          <div>cityId: {String(cityId)}</div>
          <div>airportId: {String(airportId)}</div>
          <label>
            Flow:&nbsp;
            <select value={flow} onChange={e => setFlow(e.target.value)}>
              <option value="all">All</option>
              <option value="departures">Departures</option>
              <option value="arrivals">Arrivals</option>
            </select>
          </label>
        </div>

        <PanelBoundary>
          <Suspense fallback={<div className="panel">Loading cities…</div>}>
            <CitiesPanel
              selectedCityId={cityId}
              onSelect={(id) => { setCityId(id); setAirportId(""); }}
            />
          </Suspense>
        </PanelBoundary>

        <PanelBoundary>
          <Suspense fallback={<div className="panel">Loading airports…</div>}>
            <AirportsPanel
              cityId={cityId}
              selectedAirportId={airportId}
              onSelect={setAirportId}
            />
          </Suspense>
        </PanelBoundary>
      </aside>

      <main>
        <PanelBoundary>
          <Suspense fallback={<div className="panel">Loading flights…</div>}>
            <FlightsPanel cityId={cityId} flow={flow} airportId={airportId} />
          </Suspense>
        </PanelBoundary>
      </main>
    </div>
  );
}
