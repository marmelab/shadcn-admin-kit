import { describe, expect, it, vi } from "vitest";
import { render } from "vitest-browser-react";
import type { DataProvider, UpdateParams, UpdateResult } from "ra-core";
import { deferred, makeThread } from "../test/fixtures";
import { MailTestContext } from "../test/MailTestContext";
import type { Thread } from "../types";
import { ThreadMoreMenu } from "./ThreadMoreMenu";

/**
 * Keeps each update pending until the test releases it, like a slow server
 * that applies the updates in order.
 */
const pendingUpdates = (thread: Thread) => {
  let stored = thread;
  const releases: (() => void)[] = [];
  const update = vi.fn((_resource: string, params: UpdateParams) => {
    const { promise, resolve } = deferred<UpdateResult>();
    releases.push(() => {
      stored = { ...stored, ...params.data };
      resolve({ data: stored });
    });
    return promise;
  });
  const dataProvider: Partial<DataProvider> = {
    getOne: (async () => ({ data: stored })) as DataProvider["getOne"],
    update: update as DataProvider["update"],
  };
  return {
    dataProvider,
    update,
    releaseAll: () => releases.splice(0).forEach((release) => release()),
  };
};

const renderMenu = (thread: Thread) => {
  const server = pendingUpdates(thread);
  const screen = render(
    <MailTestContext thread={thread} dataProvider={server.dataProvider}>
      <ThreadMoreMenu />
    </MailTestContext>,
  );
  return { screen, ...server };
};

describe("<ThreadMoreMenu />", () => {
  it("keeps both labels checked in quick succession", async () => {
    const { screen, update, releaseAll } = renderMenu(
      makeThread({ labels: ["work"] }),
    );
    await screen.getByRole("button", { name: "More" }).click();
    await screen.getByRole("menuitem", { name: "Labels" }).hover();
    await screen.getByRole("menuitemcheckbox", { name: "budget" }).click();
    await screen.getByRole("menuitemcheckbox", { name: "travel" }).click();

    expect(update).toHaveBeenCalledTimes(2);
    expect(update.mock.calls[1][1].data).toEqual({
      labels: ["work", "budget", "travel"],
    });
    await expect
      .element(screen.getByRole("menuitemcheckbox", { name: "travel" }))
      .toHaveAttribute("aria-checked", "true");

    releaseAll();
    for (const label of ["work", "budget", "travel"]) {
      await expect
        .element(screen.getByRole("menuitemcheckbox", { name: label }))
        .toHaveAttribute("aria-checked", "true");
    }
  });

  it("toggles the star back on a second quick click", async () => {
    const { screen, update, releaseAll } = renderMenu(makeThread());
    await screen.getByRole("button", { name: "More" }).click();
    await screen.getByRole("menuitem", { name: "Star thread" }).click();
    await screen.getByRole("button", { name: "More" }).click();
    await screen.getByRole("menuitem", { name: "Unstar thread" }).click();

    expect(update.mock.calls.map(([, params]) => params.data)).toEqual([
      { starred: true },
      { starred: false },
    ]);
    releaseAll();
    await screen.getByRole("button", { name: "More" }).click();
    await expect
      .element(screen.getByRole("menuitem", { name: "Star thread" }))
      .toBeInTheDocument();
  });
});
