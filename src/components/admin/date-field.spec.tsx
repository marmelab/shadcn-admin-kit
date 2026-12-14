import { afterEach, describe, expect, it, vi } from "vitest";
import { render } from "vitest-browser-react";

import {
  DateString,
  DateStringWithOptions,
} from "@/stories/date-field.stories";

describe("<DateField />", () => {
  // The tests run in Europe/Paris, where new Date("2017-04-23") is still April 23.
  // In negative time zones it is April 22, hence the check on the timeZone option.
  describe("with a date string without time", () => {
    afterEach(() => {
      vi.restoreAllMocks();
    });

    it("should format it in UTC", async () => {
      const toLocaleDateString = vi.spyOn(Date.prototype, "toLocaleDateString");
      const screen = render(<DateString />);
      await expect.element(screen.getByText("4/23/2017")).toBeInTheDocument();
      expect(toLocaleDateString).toHaveBeenCalledWith("en-US", {
        timeZone: "UTC",
      });
    });

    it("should format it in UTC when options are passed", async () => {
      const toLocaleDateString = vi.spyOn(Date.prototype, "toLocaleDateString");
      const screen = render(<DateStringWithOptions />);
      await expect
        .element(screen.getByText("April 23, 2017"))
        .toBeInTheDocument();
      expect(toLocaleDateString).toHaveBeenCalledWith("en-US", {
        timeZone: "UTC",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    });

    it("should let the options override the time zone", async () => {
      const toLocaleDateString = vi.spyOn(Date.prototype, "toLocaleDateString");
      render(<DateString options={{ timeZone: "America/New_York" }} />);
      await vi.waitFor(() =>
        expect(toLocaleDateString).toHaveBeenCalledWith("en-US", {
          timeZone: "America/New_York",
        }),
      );
    });
  });
});
