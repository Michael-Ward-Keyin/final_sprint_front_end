import { api } from "./client";


export async function fetchCities() {
  const { data } = await api.get("/cities");
  return data;
}

export async function fetchAirportsByCity(cityId) {
  if (!cityId) return [];
  const { data } = await api.get(`/airports/by-city/${cityId}`);
  return data;
}


export async function fetchFlightsByAirport(airportId) {
  if (!airportId) return [];
  const { data } = await api.get(`/flights/by-airport/${airportId}`);
  return data;
}


export async function fetchAirlines() {
  const { data } = await api.get("/airlines");
  return data;
}
export async function fetchAircrafts() {
  const { data } = await api.get("/aircrafts");
  return data;
}
export async function fetchGatesByAirport(airportId) {
  if (!airportId) return [];
  const { data } = await api.get(`/gates/by-airport/${airportId}`);
  return data;
}
