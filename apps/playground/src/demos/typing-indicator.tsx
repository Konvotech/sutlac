import { Bubble, BubbleContent } from "@konvotech/sutlac/components/bubble";
import { TypingIndicator } from "@konvotech/sutlac/components/typing-indicator";

export function TypingIndicatorDemo() {
  return (
    <div className="grid gap-4 text-sm">
      <div className="flex items-center gap-3">
        <TypingIndicator label="The assistant is writing" />
        <span className="text-muted-foreground">The default pill</span>
      </div>
      <Bubble variant="secondary">
        <BubbleContent>
          <TypingIndicator variant="plain" label="Ada is typing" />
        </BubbleContent>
      </Bubble>
      <p className="text-muted-foreground">
        Ada is typing <TypingIndicator variant="plain" label="" />
      </p>
    </div>
  );
}
