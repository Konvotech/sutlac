// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import * as React from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScroller,
} from "./message-scroller.js";

// jsdom has no layout. Fake one: the viewport is 100px tall and every item 50px, stacked.
const VIEWPORT_HEIGHT = 100;
const ITEM_HEIGHT = 50;

function rect(top: number, height: number): DOMRect {
  return {
    top,
    bottom: top + height,
    height,
    left: 0,
    right: 100,
    width: 100,
    x: 0,
    y: top,
    toJSON: () => ({}),
  } as DOMRect;
}

const originals = {
  getBoundingClientRect: HTMLElement.prototype.getBoundingClientRect,
};

function viewportOf(container: HTMLElement) {
  return container.querySelector<HTMLElement>('[data-slot="message-scroller-viewport"]')!;
}

beforeEach(() => {
  HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
    const viewport = this.closest<HTMLElement>('[data-slot="message-scroller-viewport"]');
    if (this.dataset.slot === "message-scroller-viewport") return rect(0, VIEWPORT_HEIGHT);
    if (viewport && this.dataset.slot === "message-scroller-item") {
      const items = [...viewport.querySelectorAll('[data-slot="message-scroller-item"]')];
      return rect(items.indexOf(this) * ITEM_HEIGHT - viewport.scrollTop, ITEM_HEIGHT);
    }
    return originals.getBoundingClientRect.call(this);
  };
});

afterEach(() => {
  cleanup();
  HTMLElement.prototype.getBoundingClientRect = originals.getBoundingClientRect;
});

/** Gives a rendered viewport scroll metrics and a `scrollTo` that applies at once. */
function fakeScrolling(viewport: HTMLElement) {
  let scrollTop = 0;
  const itemCount = () => viewport.querySelectorAll('[data-slot="message-scroller-item"]').length;
  const max = () => Math.max(0, itemCount() * ITEM_HEIGHT - VIEWPORT_HEIGHT);
  Object.defineProperties(viewport, {
    clientHeight: { configurable: true, get: () => VIEWPORT_HEIGHT },
    scrollHeight: {
      configurable: true,
      get: () => Math.max(VIEWPORT_HEIGHT, itemCount() * ITEM_HEIGHT),
    },
    scrollTop: {
      configurable: true,
      get: () => scrollTop,
      set: (value: number) => {
        scrollTop = Math.min(Math.max(0, value), max());
      },
    },
  });
  viewport.scrollTo = ((options: ScrollToOptions) => {
    viewport.scrollTop = options.top ?? scrollTop;
    viewport.dispatchEvent(new Event("scroll"));
  }) as typeof viewport.scrollTo;
  return { max };
}

function Transcript({
  count,
  followAtEnd,
  onAtEnd,
  defaultScrollPosition,
}: {
  count: number;
  followAtEnd?: boolean;
  onAtEnd?: (atEnd: boolean) => void;
  defaultScrollPosition?: "start" | "end";
}) {
  return (
    <MessageScrollerProvider
      autoScroll
      {...(defaultScrollPosition ? { defaultScrollPosition } : {})}
    >
      <MessageScroller>
        <MessageScrollerViewport followAtEnd={followAtEnd}>
          <MessageScrollerContent>
            {Array.from({ length: count }, (_, index) => (
              <MessageScrollerItem key={index} contentVisibility={false}>
                Message {index + 1}
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
          {onAtEnd ? <AtEnd onChange={onAtEnd} /> : null}
        </MessageScrollerViewport>
      </MessageScroller>
    </MessageScrollerProvider>
  );
}

function AtEnd({ onChange }: { onChange: (atEnd: boolean) => void }) {
  const { atEnd, scrollToEnd } = useMessageScroller();
  expect(typeof scrollToEnd).toBe("function");
  React.useEffect(() => onChange(atEnd), [atEnd, onChange]);
  return null;
}

/** Renders `count` items, then lays them out and settles the scroller at the end. */
async function renderAtEnd(count: number, followAtEnd?: boolean) {
  const view = render(<Transcript count={0} followAtEnd={followAtEnd} />);
  const viewport = viewportOf(view.container);
  const metrics = fakeScrolling(viewport);
  view.rerender(<Transcript count={count} followAtEnd={followAtEnd} />);
  await waitFor(() => expect(viewport.scrollTop).toBe(metrics.max()));
  const grow = async (next: number) => {
    await act(async () => {
      view.rerender(<Transcript count={next} followAtEnd={followAtEnd} />);
    });
  };
  return { view, viewport, metrics, grow };
}

describe("MessageScroller follow-at-end", () => {
  it("follows new content at the end", async () => {
    const { viewport, metrics, grow } = await renderAtEnd(4);
    expect(viewport.scrollTop).toBe(100);
    await grow(5);
    await waitFor(() => expect(viewport.scrollTop).toBe(metrics.max()));
    expect(viewport.scrollTop).toBe(150);
  });

  it("keeps following after a wheel towards the end while at the end (trackpad momentum)", async () => {
    const { viewport, metrics, grow } = await renderAtEnd(4);
    fireEvent.wheel(viewport, { deltaY: 40 });
    await grow(5);
    await waitFor(() => expect(viewport.scrollTop).toBe(metrics.max()));
    expect(viewport.scrollTop).toBe(150);
  });

  it("keeps following after End, Page Down or Space at the end", async () => {
    const { viewport, metrics, grow } = await renderAtEnd(4);
    fireEvent.keyDown(viewport, { key: "End" });
    await grow(5);
    await waitFor(() => expect(viewport.scrollTop).toBe(metrics.max()));
    fireEvent.keyDown(viewport, { key: " " });
    fireEvent.keyDown(viewport, { key: "PageDown" });
    await grow(6);
    await waitFor(() => expect(viewport.scrollTop).toBe(200));
  });

  it("keeps following after a swipe towards the end at the end", async () => {
    const { viewport, metrics, grow } = await renderAtEnd(4);
    fireEvent.touchStart(viewport, { touches: [{ clientY: 300 }] });
    fireEvent.touchMove(viewport, { touches: [{ clientY: 250 }] });
    await grow(5);
    await waitFor(() => expect(viewport.scrollTop).toBe(metrics.max()));
    expect(viewport.scrollTop).toBe(150);
  });

  it("stops following when the user scrolls up, away from the end", async () => {
    const { viewport, grow } = await renderAtEnd(4);
    fireEvent.wheel(viewport, { deltaY: -40 });
    await grow(5);
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(viewport.scrollTop).toBe(100);
  });

  it("stops following on a swipe towards the start", async () => {
    const { viewport, grow } = await renderAtEnd(4);
    fireEvent.touchStart(viewport, { touches: [{ clientY: 250 }] });
    fireEvent.touchMove(viewport, { touches: [{ clientY: 300 }] });
    await grow(5);
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(viewport.scrollTop).toBe(100);
  });

  it("keeps the headless behaviour with followAtEnd={false}", async () => {
    const { viewport, grow } = await renderAtEnd(4, false);
    fireEvent.wheel(viewport, { deltaY: 40 });
    await grow(5);
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(viewport.scrollTop).toBe(100);
  });

  it("still calls the app's own handlers", async () => {
    const calls: string[] = [];
    render(
      <MessageScrollerProvider autoScroll>
        <MessageScroller>
          <MessageScrollerViewport
            onWheel={() => calls.push("wheel")}
            onKeyDown={() => calls.push("key")}
            onTouchStart={() => calls.push("touchstart")}
            onTouchMove={() => calls.push("touchmove")}
          >
            <MessageScrollerContent />
          </MessageScrollerViewport>
        </MessageScroller>
      </MessageScrollerProvider>,
    );
    const viewport = screen.getByRole("region", { name: "Messages" });
    fireEvent.wheel(viewport, { deltaY: 10 });
    fireEvent.keyDown(viewport, { key: "End" });
    fireEvent.touchStart(viewport, { touches: [{ clientY: 1 }] });
    fireEvent.touchMove(viewport, { touches: [{ clientY: 0 }] });
    expect(calls).toEqual(["wheel", "key", "touchstart", "touchmove"]);
  });
});

describe("MessageScroller defaultScrollPosition", () => {
  it('opens at the start with defaultScrollPosition="start", and follows once the end is reached', async () => {
    const view = render(<Transcript count={0} defaultScrollPosition="start" />);
    const viewport = viewportOf(view.container);
    const metrics = fakeScrolling(viewport);
    await act(async () => {
      view.rerender(<Transcript count={8} defaultScrollPosition="start" />);
    });
    expect(metrics.max()).toBeGreaterThan(0);
    expect(viewport.scrollTop).toBe(0);

    // More content does not pull a reader at the top down to the end.
    await act(async () => {
      view.rerender(<Transcript count={10} defaultScrollPosition="start" />);
    });
    expect(viewport.scrollTop).toBe(0);

    // At the end it follows, as a transcript opened there does.
    await act(async () => {
      viewport.scrollTo({ top: metrics.max() });
    });
    await act(async () => {
      view.rerender(<Transcript count={12} defaultScrollPosition="start" />);
    });
    await waitFor(() => expect(viewport.scrollTop).toBe(metrics.max()));
  });

  it("opens at the end by default", async () => {
    const { viewport, metrics } = await renderAtEnd(8);
    expect(viewport.scrollTop).toBe(metrics.max());
  });
});

describe("useMessageScroller", () => {
  it("exposes atEnd next to the scroll commands", async () => {
    const seen: boolean[] = [];
    const onAtEnd = (atEnd: boolean) => {
      seen.push(atEnd);
    };
    const view = render(<Transcript count={0} onAtEnd={onAtEnd} />);
    const viewport = viewportOf(view.container);
    fakeScrolling(viewport);
    view.rerender(<Transcript count={4} onAtEnd={onAtEnd} />);
    await waitFor(() => expect(viewport.scrollTop).toBe(100));
    expect(seen.at(-1)).toBe(true);

    // Scrolled up: there is more below.
    fireEvent.wheel(viewport, { deltaY: -40 });
    act(() => {
      viewport.scrollTop = 20;
      fireEvent.scroll(viewport);
    });
    await waitFor(() => expect(seen.at(-1)).toBe(false));
  });
});

describe("MessageScroller look", () => {
  it("hides the scrollbar and fades the bottom edge by default", () => {
    const { container } = render(
      <MessageScrollerProvider>
        <MessageScroller>
          <MessageScrollerViewport>
            <MessageScrollerContent />
          </MessageScrollerViewport>
        </MessageScroller>
      </MessageScrollerProvider>,
    );
    const viewport = viewportOf(container);
    expect(viewport.className).toContain("scroll-fade-b");
    expect(viewport.className).toContain("[scrollbar-width:none]");
    expect(viewport.getAttribute("data-scrollbar")).toBe("hidden");
    const content = container.querySelector('[data-slot="message-scroller-content"]')!;
    expect(content.className).toContain("gap-8");
  });

  it("never scrolls sideways: the viewport hides and the content clips the x axis", () => {
    const { container } = render(
      <MessageScrollerProvider>
        <MessageScroller>
          <MessageScrollerViewport>
            <MessageScrollerContent className="px-4">
              <MessageScrollerItem>
                <span className="sr-only">A hidden label past a truncated title</span>
              </MessageScrollerItem>
            </MessageScrollerContent>
          </MessageScrollerViewport>
        </MessageScroller>
      </MessageScrollerProvider>,
    );
    const viewport = viewportOf(container).className.split(" ");
    expect(viewport).toContain("overflow-x-hidden");
    expect(viewport).toContain("overflow-y-auto");
    expect(viewport).toContain("min-w-0");
    const content = container
      .querySelector('[data-slot="message-scroller-content"]')!
      .className.split(" ");
    expect(content).toContain("overflow-x-clip");
    expect(content).toContain("min-w-0");
    // `clip`, not `hidden`: the content must not become a scroll container of its own.
    expect(content).not.toContain("overflow-x-hidden");
    expect(content).not.toContain("overflow-hidden");
    expect(content).toContain("px-4");
  });

  it("takes scrollbar, fade and gap props instead of class overrides", () => {
    const { container } = render(
      <MessageScrollerProvider>
        <MessageScroller>
          <MessageScrollerViewport scrollbar="visible" fade={false}>
            <MessageScrollerContent gap="none" />
          </MessageScrollerViewport>
        </MessageScroller>
      </MessageScrollerProvider>,
    );
    const viewport = viewportOf(container);
    expect(viewport.className).not.toContain("scroll-fade-b");
    expect(viewport.className).not.toContain("scrollbar-width");
    expect(viewport.className).not.toContain("::-webkit-scrollbar");
    expect(viewport.getAttribute("data-scrollbar")).toBe("visible");
    expect(viewport.hasAttribute("data-fade")).toBe(false);
    const content = container.querySelector('[data-slot="message-scroller-content"]')!;
    expect(content.className.split(" ")).toContain("gap-0");
    expect(content.className.split(" ")).not.toContain("gap-8");
  });

  it("renders the jump button as an icon or as a labelled pill", () => {
    render(
      <MessageScrollerProvider>
        <MessageScroller>
          <MessageScrollerViewport>
            <MessageScrollerContent />
          </MessageScrollerViewport>
          <MessageScrollerButton data-testid="icon" />
          <MessageScrollerButton data-testid="pill" appearance="label" />
          <MessageScrollerButton data-testid="custom" appearance="label" label="New messages" />
        </MessageScroller>
      </MessageScrollerProvider>,
    );
    const icon = screen.getByTestId("icon");
    expect(icon.textContent).toBe("Scroll to end");
    expect(icon.querySelector(".sr-only")).not.toBeNull();
    expect(icon.getAttribute("data-appearance")).toBe("icon");

    const pill = screen.getByTestId("pill");
    expect(pill.textContent).toBe("Jump to latest");
    expect(pill.querySelector(".sr-only")).toBeNull();
    expect(pill.querySelector("svg")).not.toBeNull();
    expect(pill.getAttribute("data-appearance")).toBe("label");
    expect(pill.getAttribute("data-variant")).toBe("outline");
    expect(pill.getAttribute("data-size")).toBe("sm");
    expect(pill.className).toContain("rounded-full");
    expect(pill.className).toContain("shadow-md");

    expect(screen.getByTestId("custom").textContent).toBe("New messages");
  });
});
