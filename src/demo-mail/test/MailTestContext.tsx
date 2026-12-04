import type { ReactNode } from "react";
import {
  CoreAdminContext,
  type DataProvider,
  ShowBase,
  testDataProvider,
} from "ra-core";
import { i18nProvider } from "../i18nProvider";
import type { Thread } from "../types";

/**
 * The app contexts around a displayed thread: the thread is fetched with
 * getOne, so that an update shows up like in the app.
 */
export const MailTestContext = ({
  thread,
  dataProvider,
  children,
}: {
  thread: Thread;
  dataProvider: Partial<DataProvider>;
  children: ReactNode;
}) => (
  <CoreAdminContext
    dataProvider={testDataProvider({
      // @ts-expect-error the thread record
      getOne: async () => ({ data: thread }),
      ...dataProvider,
    })}
    i18nProvider={i18nProvider}
  >
    <ShowBase resource="threads" id={thread.id}>
      {children}
    </ShowBase>
  </CoreAdminContext>
);
