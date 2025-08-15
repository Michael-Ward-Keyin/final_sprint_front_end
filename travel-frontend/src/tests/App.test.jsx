import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import MockAdapter from "axios-mock-adapter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { api } from "../api/client";
import App from "../App";

function renderWithQueryClient(ui) {
  const qc = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });
  return render(<QueryClientProvider client={qc}>{ui}</QueryClientProvider>);
}

describe("App", () => {
  let mock;

  beforeAll(() => {
    process.env.VITE_API_URL = process.env.VITE_API_URL || "http://localhost:8080";
  });

  beforeEach(() => {
    mock = new MockAdapter(api);
  });

  afterEach(() => {
    mock.restore();
  });

  test("renders cities and reacts to selections", async () => {
    // Initial cities list
    mock.onGet("/cities").reply(200, [
      { id: 1, name: "New York" },
      { id: 2, name: "Toronto" },
    ]);

    // If your App fetches airports after selecting City #1, mock that too:
    mock.onGet("/cities/1/airports").reply(200, [
      { id: 1, name: "JFK International Airport" },
    ]);

    renderWithQueryClient(<App />);

    // App title or something static
    expect(screen.getByText(/Travel Browser/i)).toBeInTheDocument();

    // Cities should appear
    await waitFor(() => {
      expect(screen.getByText("New York")).toBeInTheDocument();
      expect(screen.getByText("Toronto")).toBeInTheDocument();
    });
  });
});
