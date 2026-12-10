import { Button } from "@konvotech/sutlac/components/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@konvotech/sutlac/components/hover-card";

export function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger delay={100} closeDelay={100} render={<Button variant="link" />}>
        @sutlac
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="flex flex-col gap-2">
          <h4 className="font-medium">@konvotech/sutlac</h4>
          <p>Shared shadcn components on Base UI and Tailwind CSS v4.</p>
          <p className="text-xs text-muted-foreground">Used by baklava, golem and lahmacun.</p>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
