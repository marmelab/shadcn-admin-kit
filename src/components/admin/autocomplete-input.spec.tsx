import { afterEach, describe, expect, it, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import {
  Basic,
  Create,
  Disabled,
  InsideArrayInputWithValidation,
  OnCreate,
  ReadOnly,
  Required,
  WithMismatchedOptionTextAndValue,
  WithoutLabel,
  WithoutValue,
} from "@/stories/autocomplete-input.stories";

describe("<AutocompleteInput />", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should not let users change the value when disabled", async () => {
    const screen = render(<Disabled />);
    const combobox = screen.getByRole("combobox", { name: "Tag" });

    await expect.element(combobox).toHaveTextContent("Enthusiast");
    await expect.element(combobox).toBeDisabled();
    await expect
      .element(screen.getByRole("button", { name: "Clear value" }))
      .not.toBeInTheDocument();
  });

  it("should not let users change the value when read-only", async () => {
    const screen = render(<ReadOnly />);
    const combobox = screen.getByRole("combobox", { name: "Tag" });
    await combobox.click();

    await expect
      .element(screen.getByRole("option", { name: "VIP" }))
      .not.toBeInTheDocument();
    await expect
      .element(screen.getByRole("button", { name: "Clear value" }))
      .not.toBeInTheDocument();
    await expect.element(combobox).toHaveTextContent("Enthusiast");
  });

  it("should leave the value unchanged when onCreate returns nothing", async () => {
    // Users cancel the prompt
    vi.spyOn(window, "prompt").mockReturnValue(null);
    const screen = render(<OnCreate />);
    // By label, as the open popover has a search combobox too
    const combobox = screen.getByRole("combobox", { name: "Tag" });
    await combobox.click();
    await userEvent.type(screen.getByPlaceholder("Search"), "Zola");

    await screen.getByRole("option", { name: "Create Zola" }).click();

    expect(window.prompt).toHaveBeenCalledWith("New tag name", "Zola");
    // Not "@@ra-create", which matches no choice and shows the placeholder
    await expect.element(combobox).toHaveTextContent("Enthusiast");
  });

  it("should display the choices and a create option if supported", async () => {
    const screen = render(<Create />);
    const combobox = screen.getByRole("combobox");
    await combobox.click();

    // All 4 options + 1 create should be visible
    const options = screen.getByRole("option");
    expect(options.all()).toHaveLength(5);
    await expect.element(options.nth(0)).toHaveTextContent("Enthusiast");
    await expect.element(options.nth(1)).toHaveTextContent("Football Fan");
    await expect.element(options.nth(2)).toHaveTextContent("VIP");
    await expect.element(options.nth(3)).toHaveTextContent("Musician");
    await expect
      .element(options.nth(4))
      .toHaveTextContent("Start typing to create a new tag");
    const searchInput = screen.getByPlaceholder("Search");
    await userEvent.type(searchInput, "New Tag");

    await expect.poll(() => screen.getByRole("option").all()).toHaveLength(1);

    // The create option should now show the typed value
    await expect
      .element(screen.getByRole("option").nth(0))
      .toHaveTextContent("Create New Tag");
  });

  it("should filter choices by their text label", async () => {
    const screen = render(<WithMismatchedOptionTextAndValue />);
    const combobox = screen.getByRole("combobox");
    await combobox.click();

    // All 10 options should be visible
    const allOptions = screen.getByRole("option");
    expect(allOptions.all()).toHaveLength(159);

    // Type a filter that matches only 3 choice
    const searchInput = screen.getByPlaceholder("Search");
    await userEvent.type(searchInput, "aus");

    // Only "Sarah Wilson", "Lisa Rodriguez" and Tom Anderson should remain
    await expect.poll(() => screen.getByRole("option").all()).toHaveLength(4);
    const filteredOptions = screen.getByRole("option");

    await expect
      .element(filteredOptions.nth(0))
      .toHaveTextContent("AUD - Australian Dollar");
    await expect
      .element(filteredOptions.nth(1))
      .toHaveTextContent("AED - United Arab Emirates Dirham");
    await expect
      .element(filteredOptions.nth(2))
      .toHaveTextContent("BYN - Belarusian Ruble");
    await expect
      .element(filteredOptions.nth(3))
      .toHaveTextContent("UYU - Uruguayan Peso");
  });

  it("should display validation error when required and empty inside ArrayInput", async () => {
    const screen = render(<InsideArrayInputWithValidation />);
    const submitButton = screen.getByRole("button", { name: /save/i });
    await submitButton.click();
    await expect.element(screen.getByText("Required")).toBeInTheDocument();
  });

  it("should let users clear the value", async () => {
    const screen = render(<Basic />);
    const combobox = screen.getByRole("combobox");
    await expect.element(combobox).toHaveTextContent("Enthusiast");

    await screen.getByRole("button", { name: "Clear value" }).click();

    await expect.element(combobox).toHaveTextContent("Search");
    await expect.element(combobox).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.getByRole("button", { name: "Clear value" }).all(),
    ).toHaveLength(0);
  });

  it("should clear the value when users select the current choice again", async () => {
    const screen = render(<Basic />);
    const combobox = screen.getByRole("combobox");
    await combobox.click();

    await screen.getByRole("option", { name: "Enthusiast" }).click();

    await expect.element(combobox).toHaveTextContent("Search");
  });

  it("should not render a clear button when there is no value", async () => {
    const screen = render(<WithoutValue />);
    await expect.element(screen.getByRole("combobox")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Clear value" }).all(),
    ).toHaveLength(0);
  });

  it("should not render a clear button when the input is required", async () => {
    const screen = render(<Required />);
    await expect
      .element(screen.getByRole("combobox"))
      .toHaveTextContent("Enthusiast");
    expect(
      screen.getByRole("button", { name: "Clear value" }).all(),
    ).toHaveLength(0);
  });

  it("should use the placeholder prop in the dropdown search", async () => {
    const screen = render(<WithoutLabel />);
    await screen.getByRole("combobox", { name: "Select a tag" }).click();
    await expect
      .element(screen.getByPlaceholder("Select a tag"))
      .toBeInTheDocument();
  });

  it("should show a translated empty message when no choice matches", async () => {
    const screen = render(<Basic />);
    await screen.getByRole("combobox").click();
    await userEvent.type(screen.getByPlaceholder("Search"), "zzzz");
    await expect
      .element(screen.getByText("No results found."))
      .toBeInTheDocument();
  });
});
