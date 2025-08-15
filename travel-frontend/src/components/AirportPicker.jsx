import React from "react";

export default function AirportPicker({ airports, value, onChange }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <label style={{ marginRight: 8, fontWeight: 600 }}>Airport:</label>
      <select value={value || ""} onChange={(e) => onChange(e.target.value)}>
        <option value="" disabled>Choose an airport</option>
        {airports?.map((a) => (
          <option key={a.id} value={a.id}>
            {a.code ? `${a.code} — ${a.name}` : a.name}
          </option>
        ))}
      </select>
    </div>
  );
}
