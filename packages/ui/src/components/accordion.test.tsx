// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./accordion.js";

describe("Accordion", () => {
  afterEach(cleanup);

  function renderAccordion() {
    return render(
      <Accordion defaultValue={["one"]}>
        <AccordionItem value="one">
          <AccordionTrigger>First</AccordionTrigger>
          <AccordionContent>First panel</AccordionContent>
        </AccordionItem>
        <AccordionItem value="two">
          <AccordionTrigger>Second</AccordionTrigger>
          <AccordionContent>Second panel</AccordionContent>
        </AccordionItem>
      </Accordion>,
    );
  }

  it("renders items with triggers and the default open panel", () => {
    const { container } = renderAccordion();
    expect(container.querySelector('[data-slot="accordion"]')).not.toBeNull();
    expect(container.querySelectorAll('[data-slot="accordion-item"]')).toHaveLength(2);

    const first = screen.getByRole("button", { name: "First" });
    expect(first.getAttribute("data-slot")).toBe("accordion-trigger");
    expect(first.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("First panel")).toBeTruthy();
    // Each trigger has a chevron down and a chevron up icon from sutlac-icons.
    expect(first.querySelectorAll('svg[data-slot="accordion-trigger-icon"]')).toHaveLength(2);
  });

  it("opens an item when its trigger is clicked", () => {
    renderAccordion();
    const second = screen.getByRole("button", { name: "Second" });
    expect(second.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(second);

    expect(second.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Second panel")).toBeTruthy();
  });
});
