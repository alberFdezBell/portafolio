import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import { StorySection } from "../StorySection";

describe("StorySection component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders with enlarged category header '01 / Sobre mí'", () => {
    render(
      <StorySection
        aboutStory="Esta es mi historia técnica."
        avatarUrl="/alberto01.webp"
        name="Alberto"
      />
    );

    const header = screen.getByText("01 / Sobre mí");
    expect(header).toBeInTheDocument();
  });

  it("renders narrative text without profile image", () => {
    const { container } = render(
      <StorySection
        aboutStory="Historia de prueba"
        avatarUrl="/alberto01.webp"
        name="Alberto"
      />
    );

    expect(container.querySelector("img")).not.toBeInTheDocument();
    expect(container.querySelector(".sr-only p")).toHaveTextContent("Historia de prueba");
  });
});
