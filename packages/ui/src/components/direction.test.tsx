// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { DirectionProvider, useDirection } from "./direction.js";

function CurrentDirection() {
  return <span>{useDirection()}</span>;
}

describe("DirectionProvider", () => {
  afterEach(cleanup);

  it("provides the text direction to Base UI components", () => {
    render(
      <>
        <DirectionProvider direction="rtl">
          <CurrentDirection />
        </DirectionProvider>
        <CurrentDirection />
      </>,
    );
    expect(screen.getByText("rtl")).toBeTruthy();
    expect(screen.getByText("ltr")).toBeTruthy();
  });
});
