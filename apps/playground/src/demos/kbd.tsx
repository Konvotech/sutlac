import { Save01, Search01 } from "@konvotech/sutlac-icons";
import { Button } from "@konvotech/sutlac/components/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@konvotech/sutlac/components/input-group";
import { Kbd, KbdGroup } from "@konvotech/sutlac/components/kbd";
import { Tooltip, TooltipContent, TooltipTrigger } from "@konvotech/sutlac/components/tooltip";
import { Row } from "./row.js";

export function KbdDemo() {
  return (
    <div className="grid gap-4">
      <Row>
        <Kbd>Ctrl</Kbd>
        <Kbd>⌘K</Kbd>
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <Kbd>Shift</Kbd>
          <Kbd>P</Kbd>
        </KbdGroup>
        <Tooltip>
          <TooltipTrigger render={<Button size="icon-sm" variant="outline" aria-label="Save" />}>
            <Save01 />
          </TooltipTrigger>
          <TooltipContent className="pr-1.5">
            <div className="flex items-center gap-2">
              Save changes <Kbd>S</Kbd>
            </div>
          </TooltipContent>
        </Tooltip>
      </Row>
      <InputGroup className="max-w-sm">
        <InputGroupInput placeholder="Search…" />
        <InputGroupAddon>
          <Search01 />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <Kbd>⌘K</Kbd>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
