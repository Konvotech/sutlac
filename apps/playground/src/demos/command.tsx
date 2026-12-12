import * as React from "react";
import { Folder, Mail01, Settings } from "@konvotech/sutlac-icons";
import { Button } from "@konvotech/sutlac/components/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@konvotech/sutlac/components/command";

const pages = ["Inbox", "Pull requests", "Overview", "Settings", "Docs"];

/** A palette that matches and orders its items itself: cmdk's filter is off. */
function PaletteDemo() {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const matches = pages.filter((page) => page.toLowerCase().startsWith(query.toLowerCase()));
  return (
    <>
      <Button variant="outline" className="w-fit" onClick={() => setOpen(true)}>
        Open the palette
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Go to"
        description="Search the pages"
        shouldFilter={false}
        loop
      >
        <CommandInput value={query} onValueChange={setQuery} placeholder="Prefix match only…" />
        <CommandList>
          <CommandEmpty>No page starts with that.</CommandEmpty>
          <CommandGroup heading="Pages">
            {matches.map((page) => (
              <CommandItem key={page} value={page} onSelect={() => setOpen(false)}>
                {page}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}

export function CommandDemo() {
  return (
    <div className="grid gap-4">
      <Command className="max-w-sm rounded-lg border">
        <CommandInput placeholder="Type a command or search…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem>
              <Mail01 />
              Inbox
            </CommandItem>
            <CommandItem>
              <Folder />
              Projects
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings">
            <CommandItem>
              <Settings />
              Preferences
              <CommandShortcut>⌘,</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
      <PaletteDemo />
    </div>
  );
}
