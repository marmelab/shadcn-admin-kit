import { type ReactNode, useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import {
  CreateBase,
  Form,
  useNotify,
  useRecordContext,
  useRefresh,
  useSaveContext,
  useTranslate,
} from "ra-core";
import {
  BooleanInput,
  type BooleanInputProps,
} from "@/components/admin/boolean-input";
import { SaveButton } from "@/components/admin/form";
import { TextInput } from "@/components/admin/text-input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { account } from "../account";
import type { Thread } from "../types";
import { canReplyAll } from "./canReplyAll";
import { formatContacts, getToContacts } from "./formatContacts";
import { focusReplyInput, replyInputId } from "./useThreadActions";
import { touchTarget } from "./touchTarget";

export type ReplyMode = "reply" | "replyAll";

/**
 * Creates a message from me in the displayed thread, to the correspondent
 * only or to every recipient. The data provider sets the thread mute toggle,
 * so that the reply and the mute are a single request.
 */
export const ReplyForm = ({
  mode,
  onModeChange,
}: {
  mode: ReplyMode;
  onModeChange: (mode: ReplyMode) => void;
}) => {
  const thread = useRecordContext<Thread>();
  const translate = useTranslate();
  const notify = useNotify();
  const refresh = useRefresh();
  // Remounting the form clears it once the reply is sent
  const [formKey, setFormKey] = useState(0);
  if (!thread) return null;
  const hasOtherRecipients = canReplyAll(thread);
  const replyAll = hasOtherRecipients && mode === "replyAll";
  const correspondent = { name: thread.name, email: thread.email };
  const to = replyAll ? getToContacts(thread) : [correspondent];
  const cc = replyAll ? thread.cc : [];

  const switchMode = () => {
    onModeChange(replyAll ? "reply" : "replyAll");
    focusReplyInput();
  };

  return (
    <CreateBase
      resource="messages"
      redirect={false}
      transform={(data) => ({
        thread_id: thread.id,
        author: "me",
        ...account,
        to,
        cc,
        message: data.message.trim(),
        // Only when toggled, to spare the data provider a thread update
        ...(!!data.mute !== thread.muted ? { mute: !!data.mute } : {}),
        timestamp: new Date().toISOString(),
      })}
      // Hook-level, so that it still runs when another thread is opened while
      // the reply is being sent
      mutationOptions={{
        onSuccess: () => {
          setFormKey((key) => key + 1);
          onModeChange("reply");
          notify("mail.notification.sent", { type: "success" });
          // The data provider updated the thread (snippet, date): refetch it
          refresh();
        },
      }}
    >
      <Form key={formKey} className="flex flex-col gap-4 p-4">
        <DisabledWhileSaving>
          <div className="flex flex-wrap items-center gap-x-2 text-xs">
            <span>
              <span className="font-medium">{translate("mail.reply.to")}</span>{" "}
              {formatContacts(to)}
            </span>
            {cc.length > 0 ? (
              <span>
                <span className="font-medium">
                  {translate("mail.reply.cc")}
                </span>{" "}
                {formatContacts(cc)}
              </span>
            ) : null}
            {hasOtherRecipients ? (
              <Button
                type="button"
                variant="link"
                size="sm"
                className={cn("ml-auto h-auto p-0 text-xs", touchTarget)}
                onClick={switchMode}
              >
                {translate(
                  replyAll ? "mail.reply.sender_only" : "mail.action.reply_all",
                )}
              </Button>
            ) : null}
          </div>
          <TextInput
            source="message"
            id={replyInputId}
            label={false}
            helperText={false}
            multiline
            // The textarea grows with its content, rows has no effect
            inputClassName="min-h-24"
            placeholder={
              replyAll
                ? translate("mail.reply.placeholder_all")
                : translate("mail.reply.placeholder", { name: thread.name })
            }
            validate={requireText}
          />
          <div className="flex items-center gap-4">
            <MuteInput
              source="mute"
              label="mail.reply.mute"
              helperText={false}
              defaultValue={thread.muted}
            />
            <SyncMuteToggle muted={thread.muted} />
            <SaveButton
              label={replyAll ? "mail.reply.send_all" : "mail.reply.send"}
              icon={null}
              className="ml-auto"
            />
          </div>
        </DisabledWhileSaving>
      </Form>
    </CreateBase>
  );
};

/**
 * Keeps the mute toggle on the thread state, which changes after a muted reply
 * (the form remounts before the thread refetch) or from the more menu.
 */
const SyncMuteToggle = ({ muted }: { muted: boolean }) => {
  const { setValue } = useFormContext();
  useEffect(() => {
    setValue("mute", muted);
  }, [muted, setValue]);
  return null;
};

/** A reply made of spaces only is empty */
const requireText = (value?: string) =>
  value?.trim() ? undefined : "ra.validation.required";

/**
 * Disables the fields while the reply is sent: the form is cleared once it
 * is, which would wipe the changes made meanwhile.
 */
const DisabledWhileSaving = ({ children }: { children: ReactNode }) => {
  const { saving } = useSaveContext();
  return (
    <fieldset disabled={saving} className="contents">
      {children}
    </fieldset>
  );
};

/** The switch is no native control: the disabled fieldset does not reach it */
const MuteInput = (props: BooleanInputProps) => {
  const { saving } = useSaveContext();
  return <BooleanInput {...props} readOnly={saving} />;
};
