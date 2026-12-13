import { GitMerge } from "@konvotech/sutlac-icons";
import { Badge } from "@konvotech/sutlac/components/badge";
import { Row } from "./row.js";

export function BadgeDemo() {
  return (
    <div className="grid gap-3">
      <Row>
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="destructive">Destructive</Badge>
      </Row>
      {/* Status tones, with a dot before the label. */}
      <Row>
        <Badge variant="info" dot="pulse">
          Running
        </Badge>
        <Badge variant="success" dot>
          Done
        </Badge>
        <Badge variant="warning" dot>
          Waiting for you
        </Badge>
        <Badge variant="destructive" dot>
          Failed
        </Badge>
        <Badge variant="secondary" dot>
          Idle
        </Badge>
        <Badge variant="outline" dot>
          Cancelled
        </Badge>
      </Row>
      <Row>
        <Badge variant="merged">Merged</Badge>
        <Badge variant="warning">Changes requested</Badge>
        <Badge variant="info">Open</Badge>
        <Badge variant="warm" dot>
          Warm
        </Badge>
      </Row>
      {/* size="lg": 24px, for status pills beside xs buttons and in headers. */}
      <Row>
        <Badge size="lg" variant="info" dot="pulse">
          Running
        </Badge>
        <Badge size="lg" variant="merged">
          <GitMerge data-icon="inline-start" />
          Merged
        </Badge>
        <Badge size="lg" variant="warm" dot>
          Sandbox warm
        </Badge>
        <Badge size="lg" variant="secondary">
          Draft
        </Badge>
      </Row>
    </div>
  );
}
