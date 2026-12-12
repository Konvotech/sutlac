// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import * as React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { ClaudeCodeIcon, GeminiIcon, OpenAIIcon, XaiIcon } from "@konvotech/sutlac-icons/brands";
import {
  getHarnessIcon,
  getVendorIcon,
  HarnessIcon,
  harnessIds,
  monogramInitials,
  VendorIcon,
  vendorIds,
} from "./brand-icon.js";

afterEach(cleanup);

const svgOf = (container: HTMLElement) => container.querySelector("svg")!;
const fills = (svg: SVGSVGElement) =>
  new Set([...svg.querySelectorAll("path")].map((path) => path.getAttribute("fill")));

describe("HarnessIcon and VendorIcon", () => {
  it("cover the harness and vendor ids", () => {
    expect(harnessIds).toEqual(["claude-code", "opencode", "arf"]);
    expect(vendorIds).toEqual([
      "anthropic",
      "openai",
      "google",
      "openrouter",
      "ollama",
      "xai",
      "deepseek",
      "mistral",
      "meta",
      "qwen",
    ]);
  });

  it.each(harnessIds)("renders the %s harness logo", (harness) => {
    const view = render(<HarnessIcon harness={harness} />);
    const svg = svgOf(view.container);
    expect(svg.getAttribute("data-slot")).toBe("harness-icon");
    expect(svg.getAttribute("data-brand-icon")).toBe(getHarnessIcon(harness)!.id);
    expect(svg.querySelector("path")).toBeTruthy();
  });

  it.each(vendorIds)("renders the %s vendor logo", (vendor) => {
    const view = render(<VendorIcon vendor={vendor} />);
    const svg = svgOf(view.container);
    expect(svg.getAttribute("data-slot")).toBe("vendor-icon");
    expect(svg.getAttribute("data-brand-icon")).toBe(getVendorIcon(vendor)!.id);
    expect(svg.querySelector("path")).toBeTruthy();
  });

  it("maps google to Gemini and accepts aliases in any case", () => {
    expect(getVendorIcon("google")).toBe(GeminiIcon);
    expect(getVendorIcon("gemini")).toBe(GeminiIcon);
    expect(getVendorIcon("x-ai")).toBe(XaiIcon);
    expect(getVendorIcon(" OpenAI ")).toBe(OpenAIIcon);
    expect(getHarnessIcon("Claude-Code")).toBe(ClaudeCodeIcon);
    expect(getVendorIcon("toString")).toBeNull();
    expect(getHarnessIcon("constructor")).toBeNull();
  });

  it("accepts claude as an alias of claude-code", () => {
    expect(getHarnessIcon("claude")).toBe(ClaudeCodeIcon);
    expect(getHarnessIcon(" Claude ")).toBe(ClaudeCodeIcon);
    expect(harnessIds).not.toContain("claude");
    const view = render(<HarnessIcon harness="claude" />);
    const svg = svgOf(view.container);
    expect(svg.getAttribute("data-brand-icon")).toBe(ClaudeCodeIcon.id);
    expect(svg.getAttribute("data-slot")).toBe("harness-icon");
  });

  it("keeps the brand colour of colour marks", () => {
    const view = render(<HarnessIcon harness="claude-code" />);
    const svg = svgOf(view.container);
    expect(svg.getAttribute("data-colored")).toBe("true");
    expect(svg.classList).not.toContain("text-foreground");
    expect(fills(svg)).toEqual(new Set(["#d97757"]));
  });

  it("draws marks without a brand colour in text-foreground", () => {
    const view = render(<VendorIcon vendor="openai" />);
    const svg = svgOf(view.container);
    expect(svg.getAttribute("data-colored")).toBe("false");
    expect(svg.classList).toContain("text-foreground");
    expect(fills(svg)).toEqual(new Set(["currentColor"]));
  });

  it("forces monochrome with colored={false}", () => {
    const view = render(
      <>
        <HarnessIcon harness="claude-code" colored={false} />
        <VendorIcon vendor="google" colored={false} />
      </>,
    );
    for (const svg of view.container.querySelectorAll("svg")) {
      expect(svg.getAttribute("data-colored")).toBe("false");
      expect(svg.classList).toContain("text-foreground");
      expect(fills(svg)).toEqual(new Set(["currentColor"]));
      expect(svg.querySelector("linearGradient")).toBeNull();
    }
  });

  it("lets className override the text colour and passes icon props through", () => {
    const ref = React.createRef<SVGSVGElement>();
    render(
      <VendorIcon
        ref={ref}
        vendor="anthropic"
        size={16}
        title="Anthropic"
        className="text-muted-foreground"
      />,
    );
    const svg = screen.getByRole("img", { name: "Anthropic" });
    expect(ref.current).toBe(svg);
    expect(svg.getAttribute("width")).toBe("16");
    expect(svg.classList).toContain("text-muted-foreground");
    expect(svg.classList).not.toContain("text-foreground");
  });

  it("is hidden from screen readers without a label", () => {
    const view = render(
      <>
        <HarnessIcon harness="claude-code" />
        <VendorIcon vendor="openai" />
      </>,
    );
    for (const svg of view.container.querySelectorAll("svg")) {
      expect(svg.getAttribute("aria-hidden")).toBe("true");
      expect(svg.hasAttribute("role")).toBe(false);
      expect(svg.hasAttribute("aria-label")).toBe(false);
    }
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("uses label as the accessible name of logos and monograms", () => {
    render(
      <>
        <HarnessIcon harness="claude" label="Claude Code" />
        <VendorIcon vendor="openai" label="OpenAI" />
        <VendorIcon vendor="moonshotai" label="Moonshot AI" />
      </>,
    );
    for (const name of ["Claude Code", "OpenAI", "Moonshot AI"]) {
      const svg = screen.getByRole("img", { name });
      expect(svg.getAttribute("aria-label")).toBe(name);
      expect(svg.hasAttribute("aria-hidden")).toBe(false);
    }
    expect(
      screen.getByRole("img", { name: "Moonshot AI" }).querySelector("text")?.textContent,
    ).toBe("MA");
  });

  it("prefers an explicit aria-label or title over label", () => {
    render(
      <>
        <HarnessIcon harness="opencode" label="opencode" aria-label="Runs on opencode" />
        <VendorIcon vendor="google" label="Google" title="Gemini" />
      </>,
    );
    expect(screen.getByRole("img", { name: "Runs on opencode" })).toBeTruthy();
    const titled = screen.getByRole("img", { name: "Gemini" });
    expect(titled.hasAttribute("aria-label")).toBe(false);
    expect(screen.queryByRole("img", { name: "Google" })).toBeNull();
  });

  it("is decoration with decorative, keeping the label for the monogram only", () => {
    const view = render(
      <>
        <HarnessIcon harness="claude-code" label="Claude Code" decorative />
        <VendorIcon vendor="moonshotai" label="Moonshot AI" decorative aria-label="Ignored" />
      </>,
    );
    const [logo, monogram] = [...view.container.querySelectorAll("svg")];
    for (const svg of [logo!, monogram!]) {
      expect(svg.getAttribute("aria-hidden")).toBe("true");
      expect(svg.hasAttribute("aria-label")).toBe(false);
      expect(svg.hasAttribute("role")).toBe(false);
      expect(svg.hasAttribute("decorative")).toBe(false);
    }
    expect(monogram!.querySelector("text")?.textContent).toBe("MA");
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("falls back to a monogram for unknown ids, sized like the icon", () => {
    const view = render(
      <>
        <HarnessIcon harness="gemini-cli" size={20} />
        <VendorIcon vendor="moonshotai" label="Moonshot AI" colored={false} />
        <VendorIcon vendor="" />
      </>,
    );
    const [harness, vendor, empty] = [...view.container.querySelectorAll("svg")];
    expect(harness!.getAttribute("data-slot")).toBe("brand-monogram");
    expect(harness!.getAttribute("data-brand-fallback")).toBe("gemini-cli");
    expect(harness!.getAttribute("width")).toBe("20");
    expect(harness!.getAttribute("height")).toBe("20");
    expect(harness!.getAttribute("aria-hidden")).toBe("true");
    expect(harness!.querySelector("rect")?.getAttribute("rx")).toBe("5.5");
    expect(harness!.querySelector("text")?.textContent).toBe("GC");
    expect(vendor!.querySelector("text")?.textContent).toBe("MA");
    expect(vendor!.getAttribute("width")).toBe("24");
    expect(empty!.querySelector("text")?.textContent).toBe("?");
  });

  it("names the monogram with title", () => {
    render(<VendorIcon vendor="cohere" title="Cohere" />);
    expect(screen.getByRole("img", { name: "Cohere" }).querySelector("text")?.textContent).toBe(
      "C",
    );
  });
});

describe("monogramInitials", () => {
  it.each([
    ["cursor", "C"],
    ["gemini-cli", "GC"],
    ["Moonshot AI", "MA"],
    ["OpenHands", "OH"],
    ["amp code agent", "AC"],
    ["żubr", "Ż"],
    ["--", "?"],
  ])("%s → %s", (name, initials) => {
    expect(monogramInitials(name)).toBe(initials);
  });
});
