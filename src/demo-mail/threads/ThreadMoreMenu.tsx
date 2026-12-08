import { useEffect, useState } from "react";
import { EllipsisVertical } from "lucide-react";
import { useRecordContext, useTranslate } from "ra-core";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Category, Label, Thread } from "../types";
import { categories, labels } from "../types";
import { useCloseThread, useUpdateThread } from "./useThreadActions";

export const ThreadMoreMenu = () => {
  const record = useRecordContext<Thread>();
  const translate = useTranslate();
  const [updateThread, { isPending }] = useUpdateThread();
  const closeThread = useCloseThread();
  // The values of the updates still pending: the thread is only updated once
  // the server replies, so quick clicks build on these instead of on the
  // displayed thread, and none is lost
  const [requested, setRequested] = useState<Partial<Thread>>({});
  useEffect(() => {
    if (!isPending) setRequested({});
  }, [isPending]);
  if (!record) return null;
  const thread = { ...record, ...requested };
  const update = (data: Partial<Thread>) => {
    setRequested((previous) => ({ ...previous, ...data }));
    updateThread(record, data);
  };

  const markAsUnread = () => {
    // Like mail clients, go back to the list after marking as unread
    closeThread();
    updateThread(record, { read: false });
  };
  const toggleLabel = (label: Label, checked: boolean) =>
    update({
      labels: checked
        ? [...thread.labels, label]
        : thread.labels.filter((existing) => existing !== label),
    });

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label={translate("mail.action.more")}
          />
        }
      >
        <EllipsisVertical />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={markAsUnread}>
          {translate("mail.action.mark_as_unread")}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => update({ starred: !thread.starred })}>
          {translate(
            thread.starred ? "mail.action.unstar" : "mail.action.star",
          )}
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            {translate("mail.action.labels")}
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            {labels.map((label) => (
              <DropdownMenuCheckboxItem
                key={label}
                checked={thread.labels.includes(label)}
                onCheckedChange={(checked) => toggleLabel(label, checked)}
              >
                {translate(`mail.labels.${label}`)}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            {translate("mail.action.category")}
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuRadioGroup
              value={thread.category}
              // Called for the checked item too
              onValueChange={(category: Category) => {
                if (category !== thread.category) {
                  update({ category });
                }
              }}
            >
              {categories.map((category) => (
                <DropdownMenuRadioItem key={category} value={category}>
                  {translate(`mail.categories.${category}`)}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => update({ muted: !thread.muted })}>
          {translate(thread.muted ? "mail.action.unmute" : "mail.action.mute")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
