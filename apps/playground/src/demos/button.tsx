import { LinkExternal, Plus01 } from "@konvotech/sutlac-icons";
import { Button } from "@konvotech/sutlac/components/button";
import { Spinner } from "@konvotech/sutlac/components/spinner";
import { Row } from "./row.js";

export function ButtonDemo() {
  return (
    <div className="grid gap-3">
      <Row>
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="link">Link</Button>
      </Row>
      <Row>
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
        <Button size="icon" aria-label="Add">
          <Plus01 />
        </Button>
        <Button disabled>
          <Spinner />
          Saving
        </Button>
        <Button disabled focusableWhenDisabled variant="outline">
          Disabled, focusable
        </Button>
      </Row>
      {/* Rendered as anchors: they keep the link role (no role="button"). */}
      <Row>
        <Button nativeButton={false} render={<a href="#button" />}>
          Link as a button
        </Button>
        <Button nativeButton={false} variant="outline" render={<a href="#button" />}>
          <LinkExternal data-icon="inline-start" />
          Open docs
        </Button>
      </Row>
      <p className="text-sm text-muted-foreground">
        Fixed in{" "}
        <Button nativeButton={false} variant="link" size="inline" render={<a href="#button" />}>
          pull request #128
        </Button>
        , an inline link (<code>size="inline"</code>) that takes the size of the text around it.
      </p>
    </div>
  );
}
