import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { CurrentWeather } from "../features/CurrentWeather";
import { useSearchContext } from "../shared/context/SearchContext";
import { useSavedLocations } from "../features/SavedLocations/SavedLocationsContext";

vi.mock("../shared/context/SearchContext", () => ({
  useSearchContext: vi.fn(),
}));
vi.mock("../features/SavedLocations/SavedLocationsContext", () => ({
  useSavedLocations: vi.fn(),
}));

describe("CurrentWeather", () => {
  it("shows placeholder if no weather data", () => {
    vi.mocked(useSearchContext).mockReturnValue({
      weather: null,
    } as unknown as ReturnType<typeof useSearchContext>);
    vi.mocked(useSavedLocations).mockReturnValue({
      dispatch: vi.fn(),
    } as unknown as ReturnType<typeof useSavedLocations>);

    render(<CurrentWeather />);
    expect(
      screen.getByText(/enter a city and click search/iu),
    ).toBeInTheDocument();
  });

  it("renders weather data when available", () => {
    vi.mocked(useSearchContext).mockReturnValue({
      weather: { temperature: 25, weathercode: 0, windspeed: 5 },
      city: "Paris",
      units: "metric",
      location: { lat: 0, lon: 0 },
    } as unknown as ReturnType<typeof useSearchContext>);

    vi.mocked(useSavedLocations).mockReturnValue({
      dispatch: vi.fn(),
    } as unknown as ReturnType<typeof useSavedLocations>);

    render(<CurrentWeather />);
    expect(screen.getByText("Paris")).toBeInTheDocument();
    expect(screen.getByText("25°C")).toBeInTheDocument();
    expect(screen.getByText(/wind 5 km\/h/iu)).toBeInTheDocument();
  });
});
