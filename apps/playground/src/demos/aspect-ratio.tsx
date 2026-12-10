import { AspectRatio } from "@konvotech/sutlac/components/aspect-ratio";
import { Row } from "./row.js";

export function AspectRatioDemo() {
  return (
    <Row className="items-start">
      <div className="w-56">
        <AspectRatio
          ratio={16 / 9}
          className="flex items-center justify-center rounded-lg bg-linear-to-br from-chart-1 to-chart-3 text-sm font-medium text-primary-foreground"
        >
          16 / 9
        </AspectRatio>
      </div>
      <div className="w-32">
        <AspectRatio
          ratio={1}
          className="flex items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground"
        >
          1 / 1
        </AspectRatio>
      </div>
    </Row>
  );
}
