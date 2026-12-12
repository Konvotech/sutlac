import { AlertCircle, LinkExternal, Star01 } from "@konvotech/sutlac-icons";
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
      {/* A card of its own, as a link: hover fill, focus ring, no underline. */}
      <Marker variant="card" size="conversation" render={<a href="#marker" />}>
        <MarkerIcon label="Open issue" className="text-success">
          <AlertCircle />
        </MarkerIcon>
        <MarkerContent>
          <span className="font-medium text-foreground">acme/web#128</span>: Login redirect loops on
          Safari
        </MarkerContent>
        <LinkExternal className="size-3 shrink-0" aria-hidden="true" />
      </Marker>
      <Marker variant="card">
        <MarkerIcon>
          <Star01 />
        </MarkerIcon>
        <MarkerContent>The run finished and opened a pull request.</MarkerContent>
      </Marker>
    </div>
  );
}
