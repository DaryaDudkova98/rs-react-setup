import { describe, it, expect } from "vitest";
import { getWeatherIconUrl } from "../shared/utils/weatherCodes";

describe("weatherCodes utility", () => {
  it("returns correct URL for clear sky (0)", () => {
    expect(getWeatherIconUrl(0)).toContain("clear-day");
  });

  it("returns correct URL for partly cloudy (1, 2)", () => {
    expect(getWeatherIconUrl(1)).toContain("partly-cloudy-day");
    expect(getWeatherIconUrl(2)).toContain("partly-cloudy-day");
  });

  it("returns correct URL for overcast (3)", () => {
    expect(getWeatherIconUrl(3)).toContain("overcast");
  });

  it("returns correct URL for fog (45, 48)", () => {
    expect(getWeatherIconUrl(45)).toContain("fog");
  });

  it("returns correct URL for rain (51-67)", () => {
    expect(getWeatherIconUrl(51)).toContain("rain");
    expect(getWeatherIconUrl(67)).toContain("rain");
  });

  it("returns correct URL for snow (71-77)", () => {
    expect(getWeatherIconUrl(71)).toContain("snow");
  });

  it("returns correct URL for thunderstorms (95+)", () => {
    expect(getWeatherIconUrl(95)).toContain("thunderstorms");
  });

  it("returns default cloudy URL for unknown codes", () => {
    expect(getWeatherIconUrl(-1)).toContain("cloudy");
  });
});
