import * as React from "react";
import { ChevronDown, GitBranch01 } from "@konvotech/sutlac-icons";
import { Button } from "@konvotech/sutlac/components/button";
import { Input } from "@konvotech/sutlac/components/input";
import { ResponsivePicker } from "@konvotech/sutlac/components/responsive-picker";
import { ToggleGroup, ToggleGroupItem } from "@konvotech/sutlac/components/toggle-group";
import { Row } from "./row.js";

const BRANCHES = ["main", "develop", "release/2.4", "fix/login-redirect"];

/** Closes itself on a choice: no Done button in the drawer. */
function BranchPicker() {
  const [open, setOpen] = React.useState(false);
  const [branch, setBranch] = React.useState("main");
  return (
    <ResponsivePicker
      open={open}
      onOpenChange={setOpen}
      trigger={
        <Button variant="outline" size="sm">
          <GitBranch01 data-icon="inline-start" />
          {branch}
          <ChevronDown data-icon="inline-end" />
        </Button>
      }
      title="Base branch"
      description="The branch the run starts from."
      doneLabel={false}
    >
      <div className="grid gap-1" role="listbox" aria-label="Branches">
        {BRANCHES.map((name) => (
          <Button
            key={name}
            role="option"
            aria-selected={name === branch}
            variant={name === branch ? "secondary" : "ghost"}
            className="justify-start font-mono text-xs"
            onClick={() => {
              setBranch(name);
              setOpen(false);
            }}
          >
            {name}
          </Button>
        ))}
      </div>
    </ResponsivePicker>
  );
}

/** Several settings at once: the drawer ends with Done. */
function ComputePicker() {
  const [size, setSize] = React.useState("medium");
  const [timeout, setTimeout] = React.useState("30");
  return (
    <ResponsivePicker
      trigger={
        <Button variant="outline" size="sm">
          Compute: {size}, {timeout} min
          <ChevronDown data-icon="inline-end" />
        </Button>
      }
      title="Compute"
      description="The sandbox the run gets."
      align="end"
    >
      <ToggleGroup
        type="single"
        variant="outline"
        size="sm"
        value={size}
        onValueChange={setSize}
        aria-label="Size"
        className="w-full"
      >
        {["small", "medium", "large"].map((value) => (
          <ToggleGroupItem key={value} value={value} className="flex-1 capitalize">
            {value}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <label className="grid gap-1.5 text-sm">
        Timeout in minutes
        <Input
          inputMode="numeric"
          value={timeout}
          onChange={(event) => setTimeout(event.target.value)}
        />
      </label>
    </ResponsivePicker>
  );
}

export function ResponsivePickerDemo() {
  return (
    <div className="grid gap-3">
      <p className="text-sm text-muted-foreground">
        A popover next to its trigger; a bottom drawer on phones (under 768px).
      </p>
      <Row>
        <BranchPicker />
        <ComputePicker />
      </Row>
    </div>
  );
}
