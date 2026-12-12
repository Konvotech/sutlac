import { AlertCircle, Star01 } from "@konvotech/sutlac-icons";
import { Marker, MarkerContent, MarkerIcon } from "@konvotech/sutlac/components/marker";

export function MarkerDemo() {
  return (
    <div className="grid gap-3">
      <Marker>
        <MarkerIcon>
          <Star01 />
        </MarkerIcon>
        <MarkerContent>Pinned by the team</MarkerContent>
      </Marker>
      {/* The icon says something the text does not: it is announced as "Open issue". */}
      <Marker>
        <MarkerIcon label="Open issue" className="text-chart-3">
          <AlertCircle />
        </MarkerIcon>
        <MarkerContent>Flaky login test on Safari</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>Today</MarkerContent>
      </Marker>
    </div>
  );
}
