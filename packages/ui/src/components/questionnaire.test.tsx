// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "./questionnaire.js";

const items = [
  { choices: [{ value: "a" }, { value: "b" }], name: "first", required: true },
  { choices: [{ value: "c" }, { value: "d" }], name: "second" },
] as const;

describe("Questionnaire", () => {
  afterEach(cleanup);

  it("renders the current question with choices and navigation", () => {
    const { container } = render(
      <Questionnaire aria-label="Survey" defaultItem="first" items={items}>
        <QuestionnaireProgress />
        <QuestionnaireItem name="first" required>
          <QuestionnaireTitle>Pick a letter</QuestionnaireTitle>
          <QuestionnaireDescription>Choose one.</QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="a">Option A</QuestionnaireChoice>
            <QuestionnaireChoice value="b">Option B</QuestionnaireChoice>
          </QuestionnaireChoices>
        </QuestionnaireItem>
        <QuestionnaireItem name="second">
          <QuestionnaireTitle>Pick another</QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="c">Option C</QuestionnaireChoice>
            <QuestionnaireChoice value="d">Option D</QuestionnaireChoice>
          </QuestionnaireChoices>
        </QuestionnaireItem>
        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireNext />
          <QuestionnaireSubmit />
        </QuestionnaireActions>
      </Questionnaire>,
    );

    expect(container.querySelector('form[data-slot="questionnaire"]')).not.toBeNull();
    expect(container.querySelector('[data-slot="questionnaire-progress"]')).not.toBeNull();
    expect(screen.getByText("Pick a letter").dataset.slot).toBe("questionnaire-title");

    const optionA = screen.getByRole("radio", { name: "Option A" });
    expect(optionA.dataset.slot).toBe("questionnaire-choice-input");
    expect(optionA.closest('[data-slot="questionnaire-choice"]')).not.toBeNull();
    expect(screen.getByRole("button", { name: "Next" }).dataset.slot).toBe("questionnaire-next");

    fireEvent.click(optionA);
    expect((optionA as HTMLInputElement).checked).toBe(true);
    expect(
      optionA.closest('[data-slot="questionnaire-choice"]')?.hasAttribute("data-checked"),
    ).toBe(true);
  });
});
