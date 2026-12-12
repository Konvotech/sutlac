// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs.js";

const classes = (element: Element) => element.className.split(/\s+/);

function Vertical() {
  return (
    <Tabs orientation="vertical" defaultValue="general">
      <TabsList variant="line" aria-label="Settings">
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="agents">Agents</TabsTrigger>
        <TabsTrigger value="tokens">Tokens</TabsTrigger>
      </TabsList>
      <TabsContent value="general">
        <Tabs defaultValue="github">
          <TabsList aria-label="Connect">
            <TabsTrigger value="github">GitHub</TabsTrigger>
            <TabsTrigger value="slack">Slack</TabsTrigger>
          </TabsList>
          <TabsContent value="github">GitHub panel</TabsContent>
          <TabsContent value="slack">Slack panel</TabsContent>
        </Tabs>
      </TabsContent>
      <TabsContent value="agents">Agents panel</TabsContent>
      <TabsContent value="tokens">Tokens panel</TabsContent>
    </Tabs>
  );
}

describe("Tabs", () => {
  afterEach(cleanup);

  it("tells Base UI the orientation: a vertical list moves with ↑ and ↓", async () => {
    render(<Vertical />);
    const list = screen.getByRole("tablist", { name: "Settings" });
    expect(list.getAttribute("aria-orientation")).toBe("vertical");
    expect(list.getAttribute("data-orientation")).toBe("vertical");
    const general = screen.getByRole("tab", { name: "General" });
    const agents = screen.getByRole("tab", { name: "Agents" });
    await act(async () => {
      general.focus();
    });
    await act(async () => {
      fireEvent.keyDown(general, { key: "ArrowDown" });
    });
    expect(document.activeElement).toBe(agents);
    await act(async () => {
      fireEvent.keyDown(agents, { key: "ArrowUp" });
    });
    expect(document.activeElement).toBe(general);
    // ← and → belong to a horizontal list.
    await act(async () => {
      fireEvent.keyDown(general, { key: "ArrowRight" });
    });
    expect(document.activeElement).toBe(general);
  });

  it("keeps ← and → for horizontal tabs", async () => {
    render(
      <Tabs defaultValue="a">
        <TabsList>
          <TabsTrigger value="a">A</TabsTrigger>
          <TabsTrigger value="b">B</TabsTrigger>
        </TabsList>
      </Tabs>,
    );
    const a = screen.getByRole("tab", { name: "A" });
    await act(async () => {
      a.focus();
    });
    await act(async () => {
      fireEvent.keyDown(a, { key: "ArrowRight" });
    });
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: "B" }));
    expect(screen.getByRole("tablist").getAttribute("data-orientation")).toBe("horizontal");
  });

  it("styles each list by its own orientation, so nested horizontal tabs stay horizontal", () => {
    render(<Vertical />);
    const outer = screen.getByRole("tablist", { name: "Settings" });
    const inner = screen.getByRole("tablist", { name: "Connect" });
    expect(outer.getAttribute("data-orientation")).toBe("vertical");
    expect(inner.getAttribute("data-orientation")).toBe("horizontal");
    expect(screen.getByRole("tab", { name: "General" }).getAttribute("data-orientation")).toBe(
      "vertical",
    );
    expect(screen.getByRole("tab", { name: "GitHub" }).getAttribute("data-orientation")).toBe(
      "horizontal",
    );
    // No class reads the orientation of an ancestor Tabs any more.
    for (const element of [outer, inner, ...screen.getAllByRole("tab")]) {
      expect(element.className).not.toContain("group-data-vertical/tabs");
      expect(element.className).not.toContain("group-data-horizontal/tabs");
    }
    expect(classes(inner)).toEqual(
      expect.arrayContaining(["data-horizontal:h-9", "data-vertical:flex-col"]),
    );
    expect(classes(screen.getByRole("tab", { name: "GitHub" }))).toEqual(
      expect.arrayContaining(["data-vertical:w-full", "data-horizontal:after:h-0.5"]),
    );
  });

  it("scrolls a line list sideways without clipping its underline", () => {
    render(
      <Tabs defaultValue="a">
        <TabsList variant="line" scrollable aria-label="Scrolling">
          <TabsTrigger value="a">A</TabsTrigger>
        </TabsList>
        <TabsList variant="line" aria-label="Fixed">
          <TabsTrigger value="a">A</TabsTrigger>
        </TabsList>
      </Tabs>,
    );
    const scrolling = screen.getByRole("tablist", { name: "Scrolling" });
    expect(scrolling.hasAttribute("data-scrollable")).toBe(true);
    expect(classes(scrolling)).toEqual(
      expect.arrayContaining([
        "data-horizontal:overflow-x-auto",
        "data-horizontal:overflow-y-hidden",
        "max-w-full",
        "justify-start",
        // Room for the underline, which hangs 5px below the tabs.
        "data-horizontal:data-[variant=line]:pb-[5px]",
      ]),
    );
    expect(classes(scrolling)).not.toContain("justify-center");
    expect(classes(scrolling.querySelector('[role="tab"]')!)).toContain(
      "group-data-scrollable/tabs-list:flex-none",
    );
    const fixed = screen.getByRole("tablist", { name: "Fixed" });
    expect(fixed.hasAttribute("data-scrollable")).toBe(false);
    expect(fixed.className).not.toContain("overflow-x-auto");
  });
});
