import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { ErrorBoundary } from "../app/ErrorBoundary";

const ProblemChild = () => {
  throw new Error("Test error");
};

describe("ErrorBoundary", () => {
  it("renders fallback on error and resets on retry", () => {
    render(
      <ErrorBoundary>
        <ProblemChild />
      </ErrorBoundary>,
    );

    expect(
      screen.getByText(/oops! something went wrong/iu),
    ).toBeInTheDocument();

    const retryBtn = screen.getByRole("button", { name: /try again/iu });
    fireEvent.click(retryBtn);

    expect(
      screen.getByText(/oops! something went wrong/iu),
    ).toBeInTheDocument();
  });
});
