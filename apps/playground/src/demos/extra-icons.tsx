import * as React from "react";
import * as icons from "@konvotech/sutlac-icons";
import { iconMetadata } from "@konvotech/sutlac-icons/metadata";
import { Button } from "@konvotech/sutlac/components/button";
import { Input } from "@konvotech/sutlac/components/input";
import { Row } from "./row.js";

const extras = iconMetadata.filter((icon) => icon.origin === "extra").map((icon) => icon.name);

export function ExtraIconsDemo() {
  const [shown, setShown] = React.useState(false);
  return (
    <div className="grid gap-4">
      {/* The icons sutlac draws itself, in the Stratis style (`origin: "extra"` in iconMetadata). */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
        {extras.map((name) => {
          const Icon = icons[name as keyof typeof icons] as icons.IconComponent;
          return (
            <span key={name} className="flex items-center gap-2" data-testid={`extra-${name}`}>
              <Icon className="size-5" aria-hidden="true" />
              <code className="font-mono text-xs">{name}</code>
            </span>
          );
        })}
      </div>
      {/* Eye next to the Stratis EyeOpen, which lost its outline, and EyeClosed. */}
      <Row className="text-sm text-muted-foreground">
        <icons.Eye className="size-6 text-foreground" title="Eye" />
        <icons.EyeOpen className="size-6 text-foreground" title="EyeOpen (Stratis)" />
        <icons.EyeClosed className="size-6 text-foreground" title="EyeClosed" />
        <span>Eye · EyeOpen (Stratis, no outline) · EyeClosed</span>
      </Row>
      <Row className="max-w-sm flex-nowrap gap-2">
        <Input
          type={shown ? "text" : "password"}
          defaultValue="correct horse"
          aria-label="Password"
        />
        <Button
          variant="outline"
          size="icon"
          aria-label={shown ? "Hide password" : "Show password"}
          aria-pressed={shown}
          onClick={() => setShown((value) => !value)}
        >
          {shown ? <icons.EyeClosed /> : <icons.Eye />}
        </Button>
      </Row>
    </div>
  );
}
