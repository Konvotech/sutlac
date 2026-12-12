import * as React from "react";
import { Bold01, Italics01, Star01, Underline01 } from "@konvotech/sutlac-icons";
import { Button } from "@konvotech/sutlac/components/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@konvotech/sutlac/components/drawer";
import { Popover, PopoverContent, PopoverTrigger } from "@konvotech/sutlac/components/popover";
import { ToggleGroup, ToggleGroupItem } from "@konvotech/sutlac/components/toggle-group";
import { Toggle } from "@konvotech/sutlac/components/toggle";
import { Row } from "./row.js";

function Formatting() {
  return (
    <ToggleGroup multiple variant="outline" defaultValue={["bold"]}>
      <ToggleGroupItem value="bold" aria-label="Bold">
        <Bold01 />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <Italics01 />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <Underline01 />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

function Reasoning() {
  return (
    <ToggleGroup variant="outline" size="sm" spacing={0} defaultValue={["high"]} className="w-full">
      {["Low", "Medium", "High", "Max"].map((level) => (
        <ToggleGroupItem key={level} value={level.toLowerCase()} className="flex-auto">
          {level}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

function Plain() {
  return (
    <ToggleGroup defaultValue={["week"]}>
      {["Day", "Week", "Month"].map((range) => (
        <ToggleGroupItem key={range} value={range.toLowerCase()}>
          {range}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

function Surfaces() {
  return (
    <Row>
      <Popover>
        <PopoverTrigger render={<Button variant="outline" />}>On a popover</PopoverTrigger>
        <PopoverContent className="w-72 gap-3">
          <Formatting />
          <Reasoning />
          <Plain />
        </PopoverContent>
      </Popover>
      <Drawer showSwipeHandle>
        <DrawerTrigger render={<Button variant="outline" />}>In a drawer</DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Reasoning</DrawerTitle>
          </DrawerHeader>
          <div className="grid gap-3 p-4">
            <Formatting />
            <Reasoning />
            <Plain />
          </div>
        </DrawerContent>
      </Drawer>
    </Row>
  );
}

type Range = "day" | "week" | "month";

/** type="single": one value (typed), and one item always stays pressed. */
function SingleSelect() {
  const [range, setRange] = React.useState<Range>("week");
  return (
    <Row>
      <ToggleGroup<Range>
        type="single"
        variant="pill"
        size="sm"
        spacing={1.5}
        aria-label="Range"
        value={range}
        onValueChange={setRange}
      >
        <ToggleGroupItem value="day">Day</ToggleGroupItem>
        <ToggleGroupItem value="week">Week</ToggleGroupItem>
        <ToggleGroupItem value="month">Month</ToggleGroupItem>
      </ToggleGroup>
      <span className="text-sm text-muted-foreground">range: {range}</span>
    </Row>
  );
}

export function ToggleGroupDemo() {
  return (
    <div className="grid gap-4">
      <SingleSelect />
      <Row>
        <Formatting />
        <Plain />
      </Row>
      <div className="max-w-sm">
        <Reasoning />
      </div>
      <p className="text-xs text-muted-foreground">
        The pressed state uses the translucent <code className="font-mono">--toggle-active</code>{" "}
        token, so it shows on the page, a card, a popover and a drawer alike.
      </p>
      <Surfaces />
    </div>
  );
}

export function ToggleDemo() {
  return (
    <Row>
      <Toggle aria-label="Star" variant="outline">
        <Star01 />
        Star
      </Toggle>
      <Toggle aria-label="Starred" variant="outline" defaultPressed>
        <Star01 />
        Starred
      </Toggle>
      <Toggle aria-label="Starred (plain)" defaultPressed>
        <Star01 />
        Starred
      </Toggle>
      {/* Toolbars: ghost shows the state by its colour only; pill fills when pressed. */}
      <Toggle variant="ghost" size="sm" defaultPressed>
        <Star01 />
        Ghost
      </Toggle>
      <Toggle variant="pill" size="sm" defaultPressed>
        Pill
      </Toggle>
      <Toggle variant="pill" size="sm">
        Pill
      </Toggle>
    </Row>
  );
}
