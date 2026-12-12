import { InformationCircleContained } from "@konvotech/sutlac-icons";
import { Button } from "@konvotech/sutlac/components/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@konvotech/sutlac/components/tooltip";
import { Row } from "./row.js";

export function TooltipDemo() {
  return (
    <Row>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" />}>Hover me</TooltipTrigger>
        <TooltipContent>Tooltips use Base UI.</TooltipContent>
      </Tooltip>
      {/* A disabled button that says why: it stays focusable, and a tap opens the tooltip. */}
      <Tooltip>
        <TooltipTrigger render={<Button disabled focusableWhenDisabled />}>Merge</TooltipTrigger>
        <TooltipContent>Checks are still running.</TooltipContent>
      </Tooltip>
      {/* The wrap pattern, for a button that has to keep the `disabled` attribute. */}
      <Tooltip>
        <TooltipTrigger render={<span tabIndex={0} className="inline-flex rounded-md" />}>
          <Button disabled variant="outline">
            Deploy
          </Button>
        </TooltipTrigger>
        <TooltipContent>Nothing to deploy.</TooltipContent>
      </Tooltip>
      {/* Plain content: on a touch screen a tap opens it, another tap closes it. */}
      <Tooltip>
        <TooltipTrigger
          render={
            <span
              tabIndex={0}
              className="inline-flex items-center gap-1 text-sm text-muted-foreground"
            />
          }
        >
          <InformationCircleContained aria-hidden="true" className="size-4" />
          Billed monthly
        </TooltipTrigger>
        <TooltipContent>Tap or hover: the next invoice is on the 1st.</TooltipContent>
      </Tooltip>
    </Row>
  );
}
