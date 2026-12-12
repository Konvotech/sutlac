import { Inbox01 } from "@konvotech/sutlac-icons";
import { Button } from "@konvotech/sutlac/components/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@konvotech/sutlac/components/empty";

export function EmptyDemo() {
  return (
    <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-[1fr_16rem]">
      <Empty className="border border-dashed">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Inbox01 />
          </EmptyMedia>
          <EmptyTitle>No messages</EmptyTitle>
          <EmptyDescription>New messages will show up here.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button size="sm">Compose</Button>
        </EmptyContent>
      </Empty>
      {/* size="sm": for a side panel or a tab. */}
      <Empty size="sm" className="rounded-lg border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Inbox01 />
          </EmptyMedia>
          <EmptyTitle>No runs yet</EmptyTitle>
          <EmptyDescription>Runs of this chat show up here.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button size="xs" variant="outline">
            Start a run
          </Button>
        </EmptyContent>
      </Empty>
    </div>
  );
}
