// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";

import { isEditableTarget } from "./dom.js";

describe("isEditableTarget", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("is true for text fields and what is inside an editable element", () => {
    document.body.innerHTML = `
      <input id="text" />
      <input id="search" type="search" />
      <textarea id="area"></textarea>
      <select id="select"></select>
      <div contenteditable="true"><p id="rich"><b id="bold">x</b></p></div>
      <div role="textbox" id="box"></div>
    `;
    for (const id of ["text", "search", "area", "select", "rich", "bold", "box"])
      expect(isEditableTarget(document.getElementById(id)), id).toBe(true);
  });

  it("is false for buttons, checkboxes, plain elements and no target", () => {
    document.body.innerHTML = `
      <button id="button"></button>
      <input id="check" type="checkbox" />
      <input id="range" type="range" />
      <div contenteditable="false"><p id="static"></p></div>
      <p id="text"></p>
    `;
    for (const id of ["button", "check", "range", "static", "text"])
      expect(isEditableTarget(document.getElementById(id)), id).toBe(false);
    expect(isEditableTarget(null)).toBe(false);
    expect(isEditableTarget(window)).toBe(false);
  });
});
