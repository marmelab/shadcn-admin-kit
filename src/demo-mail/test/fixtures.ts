import type { Thread } from "../types";

export const makeThread = (overrides: Partial<Thread> = {}): Thread => ({
  id: 1,
  subject: "Hello",
  folder: "inbox",
  category: "primary",
  labels: [],
  read: true,
  starred: false,
  muted: false,
  name: "Alice Smith",
  email: "alice@example.com",
  to: [],
  cc: [],
  snippet: "",
  updated_at: "2026-01-01T00:00:00.000Z",
  ...overrides,
});

/** A promise resolved by the test, to keep a request pending */
export const deferred = <T>() => {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((done) => {
    resolve = done;
  });
  return { promise, resolve };
};
