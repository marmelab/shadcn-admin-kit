import { useListContext, useTranslate } from "ra-core";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

/**
 * All mail / Unread tabs, bound to the `read` filter. Hidden in the folders
 * of my own messages, which are all read.
 */
export const ReadTabs = () => {
  const { filterValues, displayedFilters, setFilters } = useListContext();
  const translate = useTranslate();
  const value = filterValues.read === false ? "unread" : "all";
  if (filterValues.folder === "drafts" || filterValues.folder === "sent") {
    return null;
  }

  const handleChange = (unreadOnly: boolean) => {
    const otherFilters = Object.fromEntries(
      Object.entries(filterValues).filter(([key]) => key !== "read"),
    );
    setFilters(
      unreadOnly ? { ...otherFilters, read: false } : otherFilters,
      displayedFilters,
    );
  };

  return (
    <Tabs
      value={value}
      onValueChange={(newValue) => handleChange(newValue === "unread")}
    >
      {/* Taller on touch screens, for the tap target size */}
      <TabsList className="pointer-coarse:group-data-horizontal/tabs:h-11">
        <TabsTrigger value="all">{translate("mail.tabs.all")}</TabsTrigger>
        <TabsTrigger value="unread">
          {translate("mail.tabs.unread")}
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
};
