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

export function ToggleGroupDemo() {
  return (
    <div className="grid gap-4">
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
    </Row>
  );
}
