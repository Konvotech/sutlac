// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./carousel.js";

describe("Carousel", () => {
  // Embla observes its container and slides; jsdom has no observers or matchMedia.
  beforeAll(() => {
    class Observer {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    }
    vi.stubGlobal("ResizeObserver", Observer);
    vi.stubGlobal("IntersectionObserver", Observer);
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: vi.fn().mockReturnValue({
        matches: false,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    });
  });

  afterEach(cleanup);
  afterAll(() => {
    vi.unstubAllGlobals();
  });

  it("renders a carousel region with slides and navigation buttons", () => {
    render(
      <Carousel>
        <CarouselContent>
          <CarouselItem>Slide 1</CarouselItem>
          <CarouselItem>Slide 2</CarouselItem>
          <CarouselItem>Slide 3</CarouselItem>
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>,
    );

    const region = screen.getByRole("region");
    expect(region.getAttribute("aria-roledescription")).toBe("carousel");
    expect(region.getAttribute("data-slot")).toBe("carousel");

    const slides = screen.getAllByRole("group");
    expect(slides).toHaveLength(3);
    expect(slides[0]!.getAttribute("aria-roledescription")).toBe("slide");

    const previous = screen.getByRole<HTMLButtonElement>("button", { name: "Previous slide" });
    expect(previous.getAttribute("data-slot")).toBe("carousel-previous");
    // Nothing to scroll back to on the first slide.
    expect(previous.disabled).toBe(true);
    expect(screen.getByRole("button", { name: "Next slide" })).toBeTruthy();
  });
});
