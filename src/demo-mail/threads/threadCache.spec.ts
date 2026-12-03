import { describe, expect, it } from "vitest";
import { QueryClient } from "@tanstack/react-query";
import type { Thread } from "../types";
import {
  refreshCounters,
  removeFromStaleLists,
  seedRecordCache,
} from "./threadCache";

const makeThread = (overrides: Partial<Thread> = {}): Thread => ({
  id: 1,
  subject: "Hello",
  folder: "inbox",
  category: "primary",
  labels: [],
  read: false,
  starred: false,
  muted: false,
  name: "Alice",
  email: "alice@example.com",
  to: [],
  cc: [],
  snippet: "",
  updated_at: "2026-01-01T00:00:00.000Z",
  ...overrides,
});

const listKey = (filter: Record<string, unknown>, perPage = 20) => [
  "threads",
  "getList",
  { filter, pagination: { page: 1, perPage } },
];

const infiniteKey = (filter: Record<string, unknown>) => [
  "threads",
  "getInfiniteList",
  { filter, pagination: { page: 1, perPage: 20 } },
];

describe("removeFromStaleLists", () => {
  it("removes a thread from the lists it no longer belongs to", () => {
    const queryClient = new QueryClient();
    const moved = makeThread({ id: 1, folder: "archive" });
    const other = makeThread({ id: 2 });
    queryClient.setQueryData(listKey({ folder: "inbox" }), {
      data: [makeThread({ id: 1 }), other],
      total: 2,
    });
    queryClient.setQueryData(infiniteKey({ folder: "inbox" }), {
      pages: [{ data: [makeThread({ id: 1 }), other], total: 2 }],
      pageParams: [1],
    });

    removeFromStaleLists(queryClient, moved);

    expect(queryClient.getQueryData(listKey({ folder: "inbox" }))).toEqual({
      data: [other],
      total: 1,
    });
    expect(
      queryClient.getQueryData(infiniteKey({ folder: "inbox" })),
    ).toMatchObject({ pages: [{ data: [other], total: 1 }] });
  });

  it("keeps a thread in the lists it still belongs to", () => {
    const queryClient = new QueryClient();
    const thread = makeThread({ labels: ["work"] });
    const list = { data: [thread], total: 1 };
    queryClient.setQueryData(listKey({ labels: "work" }), list);

    removeFromStaleLists(queryClient, thread);

    expect(queryClient.getQueryData(listKey({ labels: "work" }))).toBe(list);
  });

  it("ignores the search and the given filter keys", () => {
    const queryClient = new QueryClient();
    const thread = makeThread({ read: true });
    const list = { data: [thread], total: 1 };
    queryClient.setQueryData(
      listKey({ folder: "inbox", read: false, q: "zzz" }),
      list,
    );

    removeFromStaleLists(queryClient, thread, ["read"]);

    expect(
      queryClient.getQueryData(
        listKey({ folder: "inbox", read: false, q: "zzz" }),
      ),
    ).toBe(list);
  });

  it("supports the _neq_any operator", () => {
    const queryClient = new QueryClient();
    const thread = makeThread({ folder: "junk" });
    queryClient.setQueryData(
      listKey({ starred: true, folder_neq_any: ["junk", "trash"] }),
      { data: [thread], total: 1 },
    );

    removeFromStaleLists(queryClient, { ...thread, starred: true });

    expect(
      queryClient.getQueryData(
        listKey({ starred: true, folder_neq_any: ["junk", "trash"] }),
      ),
    ).toEqual({ data: [], total: 0 });
  });
});

describe("seedRecordCache", () => {
  it("caches the threads not cached yet, and keeps the cached ones", () => {
    const queryClient = new QueryClient();
    const cached = makeThread({ id: 1, subject: "Cached" });
    const getOneKey = (id: number) => ["threads", "getOne", { id: String(id) }];
    queryClient.setQueryData(getOneKey(1), cached);

    seedRecordCache(queryClient, [
      makeThread({ id: 1, subject: "New" }),
      makeThread({ id: 2 }),
    ]);

    expect(queryClient.getQueryData(getOneKey(1))).toBe(cached);
    expect(queryClient.getQueryData(getOneKey(2))).toMatchObject({ id: 2 });
  });
});

describe("refreshCounters", () => {
  it("invalidates only the counters that count the threads", async () => {
    const queryClient = new QueryClient();
    const inboxCounter = listKey({ folder: "inbox", read: false }, 1);
    const junkCounter = listKey({ folder: "junk", read: false }, 1);
    const inboxList = listKey({ folder: "inbox" });
    for (const key of [inboxCounter, junkCounter, inboxList]) {
      queryClient.setQueryData(key, { data: [], total: 0 });
    }

    await refreshCounters(queryClient, [makeThread()]);

    const isInvalidated = (key: unknown[]) =>
      queryClient.getQueryState(key)?.isInvalidated;
    expect(isInvalidated(inboxCounter)).toBe(true);
    expect(isInvalidated(junkCounter)).toBe(false);
    expect(isInvalidated(inboxList)).toBe(false);
  });
});
