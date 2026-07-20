import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import Counter from "../components/Counter/Counter";

describe("Counter", () => {
  it("calls increment when button is clicked", async () => {
    const increment = vi.fn();

    render(<Counter count={0} increment={increment} />);

    const button = screen.getByRole("button", {
      name: /increment counter/i,
    });

    await userEvent.click(button);

    expect(increment).toHaveBeenCalledTimes(1);
  });

  it("displays the current count", () => {
    render(<Counter count={10} increment={() => {}} />);

    expect(screen.getByText("10")).toBeInTheDocument();
  });
});
