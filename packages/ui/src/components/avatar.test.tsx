// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "./avatar.js";

describe("Avatar", () => {
  afterEach(cleanup);

  it("shows the fallback while the image has not loaded", () => {
    const { container } = render(
      <AvatarGroup>
        <Avatar size="lg">
          <AvatarImage src="https://example.com/ada.png" alt="Ada" />
          <AvatarFallback>AD</AvatarFallback>
          <AvatarBadge />
        </Avatar>
        <AvatarGroupCount>+3</AvatarGroupCount>
      </AvatarGroup>,
    );

    const avatar = container.querySelector('[data-slot="avatar"]')!;
    expect(avatar.getAttribute("data-size")).toBe("lg");
    expect(screen.getByText("AD").getAttribute("data-slot")).toBe("avatar-fallback");
    // jsdom never loads images, so Base UI keeps the image out of the DOM.
    expect(container.querySelector('[data-slot="avatar-image"]')).toBeNull();
    expect(container.querySelector('[data-slot="avatar-badge"]')).not.toBeNull();
    expect(screen.getByText("+3").getAttribute("data-slot")).toBe("avatar-group-count");
    expect(container.querySelector('[data-slot="avatar-group"]')).not.toBeNull();
  });

  it("defaults to the default size", () => {
    const { container } = render(
      <Avatar>
        <AvatarFallback>GL</AvatarFallback>
      </Avatar>,
    );
    expect(container.querySelector('[data-slot="avatar"]')!.getAttribute("data-size")).toBe(
      "default",
    );
  });
});
