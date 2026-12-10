// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import * as React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { createIcon, Icon } from "./icon.js";

const Sample = createIcon("Sample", [["path", { d: "M2 12h20" }]] as const);
const FilledSample = createIcon("FilledSample", [
  ["path", { d: "M4 4h16v16H4z", fill: "currentColor", stroke: "none" }],
] as const);

afterEach(cleanup);

describe("Icon", () => {
  it("applies the Lucide-style defaults and forwards SVG props", () => {
    const view = render(<Sample className="sample" data-state="ready" />);
    const svg = view.container.querySelector("svg");

    expect(svg?.getAttribute("width")).toBe("24");
    expect(svg?.getAttribute("height")).toBe("24");
    expect(svg?.getAttribute("stroke")).toBe("currentColor");
    expect(svg?.getAttribute("stroke-width")).toBe("2");
    expect(svg?.getAttribute("aria-hidden")).toBe("true");
    expect(svg?.classList).toContain("sample");
    expect(svg?.getAttribute("data-state")).toBe("ready");
  });

  it("honors explicit dimensions and absolute stroke width", () => {
    const view = render(
      <Sample size={48} width={30} strokeWidth={2} absoluteStrokeWidth color="red" />,
    );
    const svg = view.container.querySelector("svg");

    expect(svg?.getAttribute("width")).toBe("30");
    expect(svg?.getAttribute("height")).toBe("48");
    expect(svg?.getAttribute("stroke-width")).toBe("1");
    expect(svg?.getAttribute("stroke")).toBe("red");
    expect(svg?.getAttribute("color")).toBe("red");
  });

  it("applies color to filled icons and allows CSS classes to override presentation attributes", () => {
    const view = render(
      <>
        <style>{`.override-icon { color: rgb(1, 2, 3); stroke: rgb(4, 5, 6); }`}</style>
        <FilledSample className="override-icon" color="red" />
      </>,
    );
    const svg = view.container.querySelector("svg");

    expect(svg?.querySelector("path")?.getAttribute("fill")).toBe("currentColor");
    expect(getComputedStyle(svg!).color).toBe("rgb(1, 2, 3)");
    expect(getComputedStyle(svg!).stroke).toBe("rgb(4, 5, 6)");
  });

  it("renders accessible titles and forwards refs", () => {
    const ref = React.createRef<SVGSVGElement>();
    const view = render(<Sample ref={ref} title="Sample icon" />);

    expect(ref.current).toBe(view.container.querySelector("svg"));
    expect(ref.current?.getAttribute("role")).toBe("img");
    expect(ref.current?.hasAttribute("aria-hidden")).toBe(false);
    expect(ref.current?.querySelector("title")?.textContent).toBe("Sample icon");
  });

  it("allows the base Icon renderer to be composed", () => {
    const view = render(
      <Icon aria-label="Custom icon">
        <circle cx="12" cy="12" r="4" />
      </Icon>,
    );

    expect(view.container.querySelector("svg")?.getAttribute("role")).toBe("img");
    expect(view.container.querySelector("circle")).toBeTruthy();
  });
});
