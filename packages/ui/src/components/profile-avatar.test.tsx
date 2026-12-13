// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { StringsProvider } from "../lib/strings.js";
import { PROFILE_NAME_FALLBACK, ProfileAvatar, profileSeed } from "./profile-avatar.js";

afterEach(() => cleanup());

describe("profileSeed", () => {
  it("is the trimmed name, else the fallback", () => {
    expect(profileSeed(" Ada ")).toBe("Ada");
    expect(profileSeed("  ")).toBe(PROFILE_NAME_FALLBACK);
    expect(profileSeed(undefined, "ARF user")).toBe("ARF user");
  });
});

describe("ProfileAvatar", () => {
  it("draws the gradient, named after the person", () => {
    render(<ProfileAvatar label="Ada Lovelace" size={32} />);
    const avatar = screen.getByRole("img", { name: "Ada Lovelace" });
    expect(avatar.style.width).toBe("32px");
    expect(avatar.querySelector("img")).toBeNull();
    // GradientAvatar's drawing, not a picture.
    expect(avatar.firstElementChild).not.toBeNull();
  });

  it("is named User without a name, or the fallbackName, or the profileName string", () => {
    render(
      <>
        <ProfileAvatar size={24} />
        <ProfileAvatar size={24} fallbackName="ARF user" />
        <StringsProvider strings={{ profileName: "Someone" }}>
          <ProfileAvatar size={24} label=" " />
        </StringsProvider>
      </>,
    );
    expect(screen.getByRole("img", { name: "User" })).toBeTruthy();
    expect(screen.getByRole("img", { name: "ARF user" })).toBeTruthy();
    expect(screen.getByRole("img", { name: "Someone" })).toBeTruthy();
  });

  it("shows the uploaded picture, and the gradient when it fails to load", () => {
    const { container, rerender } = render(
      <ProfileAvatar label="Ada" seed="user-1" size={40} imageUrl="/ada.png" className="size-10" />,
    );
    const avatar = screen.getByRole("img", { name: "Ada" });
    expect(avatar.className).toContain("size-10");
    expect(avatar.dataset.image).toBe("");
    const picture = container.querySelector("img")!;
    expect(picture.getAttribute("src")).toBe("/ada.png");
    expect(picture.getAttribute("alt")).toBe("");
    expect(avatar.children).toHaveLength(1);

    fireEvent.error(picture);
    expect(container.querySelector("img")).toBeNull();
    expect(avatar.firstElementChild).not.toBeNull();
    expect(avatar.dataset.image).toBeUndefined();

    // A new picture is tried again.
    rerender(<ProfileAvatar label="Ada" seed="user-1" size={40} imageUrl="/ada-2.png" />);
    expect(container.querySelector("img")?.getAttribute("src")).toBe("/ada-2.png");
  });

  it("draws the gradient for a null imageUrl", () => {
    const { container } = render(<ProfileAvatar label="Ada" size={24} imageUrl={null} />);
    expect(container.querySelector("img")).toBeNull();
  });
});
