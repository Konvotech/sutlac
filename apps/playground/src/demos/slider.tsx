import * as React from "react";
import { Label } from "@konvotech/sutlac/components/label";
import { Slider } from "@konvotech/sutlac/components/slider";

export function SliderDemo() {
  const [volume, setVolume] = React.useState(50);
  return (
    <div className="grid max-w-sm gap-6">
      <div className="grid gap-3">
        <div className="flex items-center justify-between">
          <Label>Volume</Label>
          <span className="text-sm text-muted-foreground tabular-nums">{volume}</span>
        </div>
        <Slider
          aria-label="Volume"
          value={[volume]}
          onValueChange={(value) => setVolume(Array.isArray(value) ? value[0]! : value)}
          max={100}
          step={1}
        />
      </div>
      <Slider aria-label="Price range" defaultValue={[25, 75]} max={100} step={5} />
      <Slider aria-label="Disabled" defaultValue={[40]} disabled />
    </div>
  );
}
