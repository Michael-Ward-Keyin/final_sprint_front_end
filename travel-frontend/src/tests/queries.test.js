import MockAdapter from "axios-mock-adapter";
import { api } from "../api/client";
import {
  fetchCities,
  fetchAirportsByCity,
  fetchAircrafts,
  fetchPassengersByAircraft,
} from "../api/queries";

describe("queries API functions", () => {
  let mock;

  beforeAll(() => {
    // Ensure base URL exists for code paths that read it
    process.env.VITE_API_URL = process.env.VITE_API_URL || "http://localhost:8080";
  });

  beforeEach(() => {
    mock = new MockAdapter(api);
  });

  afterEach(() => {
    mock.restore();
  });

  test("fetchCities returns list", async () => {
    const cities = [{ id: 1, name: "New York" }, { id: 2, name: "Toronto" }];
    mock.onGet("/cities").reply(200, cities);

    const res = await fetchCities();
    expect(res).toEqual(cities);
  });

  test("fetchAirportsByCity returns list", async () => {
    const airports = [{ id: 1, name: "JFK" }];
    mock.onGet("/cities/1/airports").reply(200, airports);

    const res = await fetchAirportsByCity(1);
    expect(res).toEqual(airports);
  });

  test("fetchAircrafts returns list", async () => {
    const aircrafts = [{ id: 1, model: "737" }];
    mock.onGet("/aircrafts").reply(200, aircrafts);

    const res = await fetchAircrafts();
    expect(res).toEqual(aircrafts);
  });

  test("fetchPassengersByAircraft returns list", async () => {
    const pax = [{ id: 1, firstName: "Alex", lastName: "Smith" }];
    mock.onGet("/aircrafts/1/passengers").reply(200, pax);

    const res = await fetchPassengersByAircraft(1);
    expect(res).toEqual(pax);
  });
});
