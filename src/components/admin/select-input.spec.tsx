import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { Basic } from "@/stories/select-input.stories";

const openDropdown = async (trigger: HTMLElement) => {
  trigger.focus();
  await userEvent.keyboard("{Enter}");
};

describe("<SelectInput />", () => {
  it("should display the label of the initially selected choice, not its value", async () => {
    const screen = render(<Basic />);
    await expect
      .element(screen.getByRole("combobox"))
      .toHaveTextContent("He/Him");
  });

  it("should display the label of the choice the user picks", async () => {
    const screen = render(<Basic />);
    const trigger = screen.getByRole("combobox");
    await openDropdown(trigger.element() as HTMLElement);
    await screen.getByRole("option", { name: "They/Them" }).click();
    await expect.element(trigger).toHaveTextContent("They/Them");
  });

  it("should let users clear the value with the clear button", async () => {
    const screen = render(<Basic />);
    const trigger = screen.getByRole("combobox");
    await expect.element(trigger).toHaveTextContent("He/Him");

    await screen.getByRole("button", { name: "Clear value" }).click();

    await expect.element(trigger).not.toHaveTextContent("He/Him");
    expect(
      screen.getByRole("button", { name: "Clear value" }).all(),
    ).toHaveLength(0);
  });
});
