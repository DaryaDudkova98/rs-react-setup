import { render, screen } from "@testing-library/react";
import { App } from "../app/App";
import { SavedLocationsProvider } from "../features/SavedLocations/SavedLocationsContext";

describe("App", () => {
  it("renders the main heading", () => {
    render(
      <SavedLocationsProvider>
        <App />
      </SavedLocationsProvider>,
    );
    expect(
      screen.getByRole("heading", { name: /weather dashboard/iu }),
    ).toBeInTheDocument();
  });
});
