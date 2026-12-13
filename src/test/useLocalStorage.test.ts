import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { useLocalStorage } from "../shared/hooks/useLocalStorage";

const mockReducer = (state: number, action: { type: "INCREMENT" }) => {
  if (action.type === "INCREMENT") return state + 1;
  return state;
};

describe("useLocalStorage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("should initialize with initial state if storage is empty", () => {
    const { result } = renderHook(() =>
      useLocalStorage("test-key", mockReducer, 0),
    );
    expect(result.current[0]).toBe(0);
  });

  it("should read from localStorage on mount", () => {
    localStorage.setItem("test-key", JSON.stringify(42));

    const { result } = renderHook(() =>
      useLocalStorage("test-key", mockReducer, 0),
    );
    expect(result.current[0]).toBe(42);
  });

  it("should update localStorage when state changes", () => {
    const { result } = renderHook(() =>
      useLocalStorage("test-key", mockReducer, 0),
    );

    act(() => {
      result.current[1]({ type: "INCREMENT" });
    });

    expect(result.current[0]).toBe(1);
    expect(localStorage.getItem("test-key")).toBe("1");
  });
});
