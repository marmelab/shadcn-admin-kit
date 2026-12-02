import type { Contact, Thread } from "../types";

export const formatContacts = (contacts: Contact[]) =>
  contacts.map((contact) => contact.name).join(", ");

/** The To contacts of a thread: its correspondent, then the other ones */
export const getToContacts = (
  thread: Pick<Thread, "name" | "email" | "to">,
): Contact[] => [{ name: thread.name, email: thread.email }, ...thread.to];
