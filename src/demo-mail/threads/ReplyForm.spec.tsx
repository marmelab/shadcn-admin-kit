import { describe, expect, it, vi } from "vitest";
import { render } from "vitest-browser-react";
import type { CreateParams, CreateResult } from "ra-core";
import { deferred, makeThread } from "../test/fixtures";
import { MailTestContext } from "../test/MailTestContext";
import { ReplyForm } from "./ReplyForm";

const renderReplyForm = () => {
  const { promise, resolve } = deferred<CreateResult>();
  const create = vi.fn((_resource: string, _params: CreateParams) => promise);
  const thread = makeThread({
    cc: [{ name: "Bob", email: "bob@example.com" }],
  });
  const screen = render(
    <MailTestContext thread={thread} dataProvider={{ create }}>
      <ReplyForm mode="reply" onModeChange={() => {}} />
    </MailTestContext>,
  );
  return { screen, create, resolve };
};

describe("<ReplyForm />", () => {
  it("rejects a reply made of spaces only", async () => {
    const { screen, create } = renderReplyForm();
    await screen.getByPlaceholder("Reply Alice Smith...").fill("   ");
    await screen.getByRole("button", { name: "Send" }).click();

    await expect.element(screen.getByText("Required")).toBeInTheDocument();
    expect(create).not.toHaveBeenCalled();
  });

  it("sends the reply trimmed and disables the fields while sending", async () => {
    const { screen, create, resolve } = renderReplyForm();
    const message = screen.getByPlaceholder("Reply Alice Smith...");
    await message.fill("  Hello  ");
    await screen.getByRole("button", { name: "Send" }).click();

    await expect.poll(() => create).toHaveBeenCalledOnce();
    expect(create.mock.calls[0][1].data).toMatchObject({ message: "Hello" });
    await expect.element(message).toBeDisabled();
    await expect
      .element(screen.getByRole("button", { name: "Reply all" }))
      .toBeDisabled();
    await expect
      .element(screen.getByRole("switch", { name: "Mute this thread" }))
      .toBeDisabled();

    resolve({ data: { id: 1 } });
    await expect.element(message).toBeEnabled();
    await expect.element(message).toHaveValue("");
  });
});
