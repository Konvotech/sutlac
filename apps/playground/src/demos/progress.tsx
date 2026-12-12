import * as React from "react";
import { Button } from "@konvotech/sutlac/components/button";
import { Progress, ProgressLabel, ProgressValue } from "@konvotech/sutlac/components/progress";

export function ProgressDemo() {
  const [value, setValue] = React.useState(35);
  return (
    <div className="grid max-w-sm gap-4">
      <Progress value={value}>
        <ProgressLabel>Upload</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Button
        size="sm"
        variant="outline"
        className="w-fit"
        onClick={() => setValue((current) => (current >= 100 ? 0 : current + 15))}
      >
        Advance
      </Button>
      {/* Tones, and classes for the bar and the track. */}
      <Progress value={42} tone="success">
        <ProgressLabel>Checks passed</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Progress value={86} tone="warning">
        <ProgressLabel>Plan usage</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Progress value={100} tone="destructive">
        <ProgressLabel>Sandbox limit</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Progress value={55} tone="muted" trackClassName="h-1" aria-label="Share of spend" />
      <Progress value={70} indicatorClassName="bg-chart-1" aria-label="Custom colour" />
    </div>
  );
}
