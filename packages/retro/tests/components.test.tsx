import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import {
  AmberBadge,
  GlossyButton,
  LedCounter,
  RetroAlert,
  RetroDialog,
  RetroTabs,
  SkipLink,
} from "../src";

describe("@covid-82/ag-ui-retro components", () => {
  it("GlossyButton defaults to type=button and passes axe", async () => {
    const { container } = render(<GlossyButton variant="primary">Launch</GlossyButton>);
    expect(screen.getByRole("button", { name: "Launch" })).toHaveAttribute("type", "button");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("LedCounter pads digits and exposes output label", () => {
    render(<LedCounter value={42} digits={6} label="Hits" />);
    expect(screen.getByRole("status")).toHaveTextContent("000042");
  });

  it("RetroDialog closes on Escape and keeps backdrop sibling", async () => {
    const onClose = vi.fn();
    const { container } = render(
      <RetroDialog open onClose={onClose} title="Window Title">
        <AmberBadge>READY</AmberBadge>
      </RetroDialog>,
    );
    const dialog = screen.getByRole("dialog", { name: "Window Title" });
    expect(dialog).toBeVisible();
    expect(dialog.closest('[aria-hidden="true"]')).toBeNull();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("RetroTabs supports ArrowRight keyboard navigation", async () => {
    const onChange = vi.fn();
    const { container } = render(
      <RetroTabs
        value="a"
        onValueChange={onChange}
        items={[
          { value: "a", label: "General", content: <p>Panel A</p> },
          { value: "b", label: "Code", content: <p>Panel B</p> },
        ]}
      />,
    );
    const first = screen.getByRole("tab", { name: "General" });
    first.focus();
    fireEvent.keyDown(first, { key: "ArrowRight" });
    expect(onChange).toHaveBeenCalledWith("b");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("RetroAlert and SkipLink work cleanly", async () => {
    const { container } = render(
      <>
        <SkipLink targetId="main-content" />
        <main id="main-content">
          <RetroAlert tone="info" title="Notice">
            Retro theme loaded.
          </RetroAlert>
        </main>
      </>,
    );
    fireEvent.click(screen.getByRole("link", { name: "Skip to main content" }));
    expect(document.getElementById("main-content")).toHaveFocus();
    expect(await axe(container)).toHaveNoViolations();
  });
});
