import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import {
  AmberBadge,
  GlossyButton,
  LedCounter,
  RetroAlert,
  RetroDialog,
  RetroDropdownMenu,
  RetroEmptyState,
  RetroFooter,
  RetroHeader,
  RetroHero,
  RetroNumberInput,
  RetroProgress,
  RetroSearchInput,
  RetroSidebar,
  RetroSkeleton,
  RetroTable,
  RetroTabs,
  RetroTooltip,
  SkipLink,
  TickerBar,
} from "../src";

describe("@covid-82/ag-ui-retro v1.0.0", () => {
  it("GlossyButton defaults to type=button and passes axe", async () => {
    const { container } = render(<GlossyButton variant="primary">Launch</GlossyButton>);
    expect(screen.getByRole("button", { name: "Launch" })).toHaveAttribute("type", "button");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("LedCounter pads digits cleanly", () => {
    render(<LedCounter value={42} digits={6} label="Hits" />);
    expect(screen.getByRole("status")).toHaveTextContent("000042");
  });

  it("TickerBar toggles Pause/Play", () => {
    render(<TickerBar items={["Hello Web 2.0"]} />);
    const btn = screen.getByRole("button", { name: "Pause ticker" });
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-pressed", "true");
    expect(btn).toHaveAttribute("aria-label", "Resume ticker");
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

  it("RetroTable, RetroProgress, and RetroNumberInput render cleanly", async () => {
    const onNum = vi.fn();
    const { container } = render(
      <div>
        <RetroTable
          columns={[{ key: "name", header: "User" }]}
          data={[{ id: 1, name: "Alex" }]}
        />
        <RetroProgress value={70} label="Upload" />
        <RetroNumberInput value={2} onChange={onNum} label="Qty" />
      </div>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }));
    expect(onNum).toHaveBeenCalledWith(3);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("RetroAlert and SkipLink work without uncaught errors", async () => {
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

  it("RetroHeader, RetroHero, RetroFooter, and RetroSidebar pass axe", async () => {
    const { container } = render(
      <div>
        <RetroHeader
          brand={<span>App</span>}
          items={[{ label: "Home", active: true }, { label: "Docs" }]}
          actions={<GlossyButton size="sm">Login</GlossyButton>}
        />
        <RetroHero
          badge={<AmberBadge>NEW</AmberBadge>}
          title="Hello Retro"
          description="Web 2.0 components for React."
          actions={<GlossyButton variant="primary">Start</GlossyButton>}
        />
        <RetroSidebar
          header="Menu"
          groups={[{ label: "Main", items: [{ label: "Overview", active: true }] }]}
        />
        <RetroFooter
          brand="App"
          columns={[{ heading: "Links", links: [{ label: "Docs", href: "#docs" }] }]}
          copyright="© 2026"
        />
      </div>,
    );
    expect(screen.getByRole("heading", { name: "Hello Retro" })).toBeVisible();
    expect(await axe(container)).toHaveNoViolations();
  });

  it("RetroSearchInput, RetroEmptyState, RetroSkeleton, RetroDropdownMenu, and RetroTooltip work", async () => {
    const onSearch = vi.fn();
    const onSelect = vi.fn();
    const { container } = render(
      <div>
        <RetroSearchInput value="abc" onChange={onSearch} />
        <RetroSkeleton />
        <RetroEmptyState title="Empty" description="No rows." />
        <RetroDropdownMenu label="Menu" items={[{ label: "Edit", onSelect }]} />
        <RetroTooltip content="Info">
          <GlossyButton size="sm">Hover</GlossyButton>
        </RetroTooltip>
      </div>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(onSearch).toHaveBeenCalledWith("");
    fireEvent.click(screen.getByRole("button", { name: /Menu/i }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(await axe(container)).toHaveNoViolations();
  });
});
