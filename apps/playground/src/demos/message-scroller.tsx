import * as React from "react";
import { Bubble, BubbleContent } from "@konvotech/sutlac/components/bubble";
import { Button } from "@konvotech/sutlac/components/button";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScroller,
} from "@konvotech/sutlac/components/message-scroller";
import { Switch } from "@konvotech/sutlac/components/switch";
import { Row } from "./row.js";

const WORDS =
  "The run checks out the branch, installs the dependencies, runs the type checker and the tests, then writes a summary of what changed and why".split(
    " ",
  );

function AtEndBadge() {
  const { atEnd } = useMessageScroller();
  return (
    <span className="text-xs text-muted-foreground" data-testid="at-end">
      atEnd: {String(atEnd)}
    </span>
  );
}

/** A live transcript: new lines stream in while the scroller follows the end. */
function LiveTranscript() {
  const [lines, setLines] = React.useState<string[]>(() =>
    Array.from({ length: 6 }, (_, index) => `Step ${index + 1}: ${WORDS.slice(0, 8).join(" ")}`),
  );
  const [streaming, setStreaming] = React.useState(false);

  React.useEffect(() => {
    if (!streaming) return;
    const timer = window.setInterval(() => {
      setLines((current) => {
        const last = current.at(-1) ?? "";
        // The words after the "Step n:" prefix.
        const words = last.split(" ").length - 2;
        // Grow the last line word by word, then start a new one.
        if (words < WORDS.length) return [...current.slice(0, -1), `${last} ${WORDS[words]}`];
        return [...current, `Step ${current.length + 1}: ${WORDS[0]}`];
      });
    }, 120);
    return () => window.clearInterval(timer);
  }, [streaming]);

  return (
    <div className="grid gap-2">
      <Row>
        <label className="flex items-center gap-2 text-sm">
          <Switch checked={streaming} onCheckedChange={setStreaming} />
          Stream new content
        </label>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setLines((current) => [...current, `Step ${current.length + 1}: done.`])}
        >
          Add a line
        </Button>
      </Row>
      <MessageScrollerProvider autoScroll>
        <MessageScroller className="h-64 rounded-lg border">
          <MessageScrollerViewport scrollbar="visible" fade={false}>
            <MessageScrollerContent gap="none" className="px-4 pt-3 pb-8">
              {lines.map((line, index) => (
                <MessageScrollerItem
                  key={index}
                  contentVisibility={index < lines.length - 1}
                  className="border-b py-2 text-sm last:border-b-0"
                >
                  {line}
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton appearance="label" />
          <div className="absolute top-2 right-4 rounded bg-background/80 px-1.5">
            <AtEndBadge />
          </div>
        </MessageScroller>
      </MessageScrollerProvider>
      <p className="text-xs text-muted-foreground">
        <code className="font-mono">autoScroll</code>,{" "}
        <code className="font-mono">scrollbar="visible"</code>,{" "}
        <code className="font-mono">fade={"{false}"}</code>,{" "}
        <code className="font-mono">gap="none"</code> and{" "}
        <code className="font-mono">appearance="label"</code>. Wheeling, swiping or pressing End at
        the end keeps following; scrolling up stops it.
      </p>
    </div>
  );
}

function DefaultScroller() {
  return (
    <MessageScrollerProvider>
      <MessageScroller className="h-64 rounded-lg border">
        <MessageScrollerViewport>
          <MessageScrollerContent gap="sm" className="p-4">
            {Array.from({ length: 20 }, (_, index) => (
              <MessageScrollerItem key={index}>
                <Bubble variant={index % 2 ? "secondary" : "default"}>
                  <BubbleContent>Message {index + 1}</BubbleContent>
                </Bubble>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton direction="end" aria-label="Scroll to latest" />
      </MessageScroller>
    </MessageScrollerProvider>
  );
}

/** A finished transcript, read from the top: it opens at the first line. */
function FromTheStart() {
  return (
    <MessageScrollerProvider defaultScrollPosition="start">
      <MessageScroller className="h-64 rounded-lg border" data-testid="scroller-start">
        <MessageScrollerViewport scrollbar="visible">
          <MessageScrollerContent gap="none" className="px-4 py-3">
            {Array.from({ length: 24 }, (_, index) => (
              <MessageScrollerItem key={index} className="border-b py-2 text-sm last:border-b-0">
                Step {index + 1}: {WORDS.slice(0, 6 + (index % 5)).join(" ")}
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton appearance="label" />
      </MessageScroller>
    </MessageScrollerProvider>
  );
}

/**
 * Rows that reach past the column: a box wider than it, and a hidden label after a truncated
 * title. The viewport hides and the content clips the x axis, so the feed can't pan sideways.
 */
function NoSidewaysScroll() {
  return (
    <MessageScrollerProvider defaultScrollPosition="start">
      <MessageScroller className="h-64 rounded-lg border" data-testid="scroller-no-sideways">
        <MessageScrollerViewport>
          <MessageScrollerContent gap="sm" className="px-4 py-3">
            <MessageScrollerItem className="text-sm">
              Try to scroll this feed sideways: it only scrolls up and down.
            </MessageScrollerItem>
            <MessageScrollerItem>
              <div className="w-[150%] rounded-md border border-dashed p-2 text-sm text-muted-foreground">
                A row 150% as wide as the column. Its right edge is clipped.
              </div>
            </MessageScrollerItem>
            {Array.from({ length: 8 }, (_, index) => (
              <MessageScrollerItem key={index}>
                <article className="relative rounded-md border p-2 text-sm">
                  <a href="#message-scroller" className="block truncate font-medium">
                    Run {index + 1}: {WORDS.join(" ")}
                    <span className="sr-only"> (opens the run)</span>
                  </a>
                </article>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
      </MessageScroller>
    </MessageScrollerProvider>
  );
}

export function MessageScrollerDemo() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="grid gap-2">
        <p className="text-sm text-muted-foreground">
          Default look: hidden scrollbar, bottom fade.
        </p>
        <DefaultScroller />
      </div>
      <LiveTranscript />
      <div className="grid gap-2">
        <p className="text-sm text-muted-foreground">
          <code className="font-mono">defaultScrollPosition="start"</code>: opens at the first item.
        </p>
        <FromTheStart />
      </div>
      <div className="grid gap-2">
        <p className="text-sm text-muted-foreground">
          Never scrolls sideways: rows wider than the column are clipped.
        </p>
        <NoSidewaysScroll />
      </div>
    </div>
  );
}
