// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import {
  DescriptionDetails,
  DescriptionHint,
  DescriptionItem,
  DescriptionList,
  DescriptionTerm,
} from "./description-list.js";

describe("DescriptionList", () => {
  afterEach(cleanup);

  it("pairs each term with its details in a dl", () => {
    const { container } = render(
      <DescriptionList>
        <DescriptionItem>
          <DescriptionTerm>Branch</DescriptionTerm>
          <DescriptionDetails>fix/login</DescriptionDetails>
        </DescriptionItem>
        <DescriptionItem>
          <DescriptionTerm>Input</DescriptionTerm>
          <DescriptionDetails>
            12,480 <DescriptionHint>tokens</DescriptionHint>
          </DescriptionDetails>
        </DescriptionItem>
      </DescriptionList>,
    );
    const list = container.querySelector("dl")!;
    expect(list.dataset.slot).toBe("description-list");
    expect(list.dataset.variant).toBe("default");
    expect(list.dataset.layout).toBe("row");
    expect(screen.getAllByRole("term").map((term) => term.textContent)).toEqual([
      "Branch",
      "Input",
    ]);
    expect(screen.getAllByRole("definition").map((details) => details.textContent)).toEqual([
      "fix/login",
      "12,480 tokens",
    ]);
    // Each pair is grouped in a div, which a dl allows.
    const term = screen.getByText("Branch");
    expect(term.tagName).toBe("DT");
    expect(term.parentElement?.dataset.slot).toBe("description-item");
    expect(term.parentElement?.parentElement).toBe(list);
    expect(screen.getByText("tokens").dataset.slot).toBe("description-hint");
  });

  it("has a card variant and a stacked layout", () => {
    const { container } = render(
      <DescriptionList variant="card" layout="stacked" className="max-w-sm">
        <DescriptionItem>
          <DescriptionTerm>Started by</DescriptionTerm>
          <DescriptionDetails>Ada</DescriptionDetails>
        </DescriptionItem>
      </DescriptionList>,
    );
    const list = container.querySelector("dl")!;
    expect(list.dataset.variant).toBe("card");
    expect(list.dataset.layout).toBe("stacked");
    expect(list.className.split(" ")).toEqual(
      expect.arrayContaining([
        "group/description-list",
        "data-[variant=card]:divide-y",
        "max-w-sm",
      ]),
    );
  });
});
