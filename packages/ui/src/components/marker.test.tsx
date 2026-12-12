// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Marker, MarkerContent, MarkerIcon } from "./marker.js";

describe("Marker", () => {
  afterEach(cleanup);

  it("hides a decorative icon from screen readers", () => {
    render(
      <Marker>
        <MarkerIcon data-testid="icon">
          <svg />
        </MarkerIcon>
        <MarkerContent>Branch created</MarkerContent>
      </Marker>,
    );
    const icon = screen.getByTestId("icon");
    expect(icon.getAttribute("data-slot")).toBe("marker-icon");
    expect(icon.getAttribute("aria-hidden")).toBe("true");
    expect(icon.hasAttribute("role")).toBe(false);
    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.getByText("Branch created").closest('[data-slot="marker"]')).not.toBeNull();
  });

  it("announces an icon that carries meaning, with label or aria-label", () => {
    render(
      <Marker>
        <MarkerIcon label="Open issue">
          <svg aria-hidden="true" />
        </MarkerIcon>
        <MarkerContent>Flaky login test</MarkerContent>
        <MarkerIcon aria-label="Opens GitHub">
          <svg aria-hidden="true" />
        </MarkerIcon>
      </Marker>,
    );
    for (const name of ["Open issue", "Opens GitHub"]) {
      const icon = screen.getByRole("img", { name });
      expect(icon.getAttribute("data-slot")).toBe("marker-icon");
      expect(icon.hasAttribute("aria-hidden")).toBe(false);
      expect(icon.hasAttribute("label")).toBe(false);
    }
  });

  it("can still be forced visible or hidden with aria-hidden", () => {
    render(
      <MarkerIcon data-testid="icon" aria-hidden={false}>
        <svg />
      </MarkerIcon>,
    );
    expect(screen.getByTestId("icon").getAttribute("aria-hidden")).toBe("false");
  });
});
