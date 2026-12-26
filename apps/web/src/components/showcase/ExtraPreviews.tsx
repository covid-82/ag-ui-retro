import { lazy, Suspense, type ComponentType } from "react";
import type { ComponentId } from "../../data/types";

type PreviewProps = { detailed?: boolean };
type LazyPreview = ComponentType<PreviewProps>;

const lazyPreview = <T extends Record<string, LazyPreview>>(
  loader: () => Promise<T>,
  key: keyof T,
) =>
  lazy(async () => {
    const mod = await loader();
    return { default: mod[key] };
  });

const loadActions = () => import("./previews/ActionsPreviews");
const loadForms = () => import("./previews/FormsPreviews");
const loadNavigation = () => import("./previews/NavigationPreviews");
const loadDataDisplay = () => import("./previews/DataDisplayPreviews");
const loadFeedback = () => import("./previews/FeedbackOverlaysPreviews");
const loadLayout = () => import("./previews/LayoutThemeUtilityPreviews");

const previewMap: Partial<Record<ComponentId, LazyPreview>> = {
  "icon-button": lazyPreview(loadActions, "IconButtonPreview"),
  link: lazyPreview(loadActions, "LinkPreview"),
  "toggle-group": lazyPreview(loadActions, "ToggleGroupPreview"),
  textarea: lazyPreview(loadForms, "TextareaPreview"),
  combobox: lazyPreview(loadForms, "ComboboxPreview"),
  "multi-select": lazyPreview(loadForms, "MultiSelectPreview"),
  "number-input": lazyPreview(loadForms, "NumberInputPreview"),
  "otp-input": lazyPreview(loadForms, "OtpInputPreview"),
  "file-upload": lazyPreview(loadForms, "FileUploadPreview"),
  "date-picker": lazyPreview(loadForms, "DatePickerPreview"),
  "time-picker": lazyPreview(loadForms, "TimePickerPreview"),
  form: lazyPreview(loadForms, "FormPreview"),
  breadcrumb: lazyPreview(loadNavigation, "BreadcrumbPreview"),
  sidebar: lazyPreview(loadNavigation, "SidebarPreview"),
  "app-bar": lazyPreview(loadNavigation, "AppBarPreview"),
  stepper: lazyPreview(loadNavigation, "StepperPreview"),
  "command-menu": lazyPreview(loadNavigation, "CommandMenuPreview"),
  "tree-view": lazyPreview(loadNavigation, "TreeViewPreview"),
  chip: lazyPreview(loadDataDisplay, "ChipPreview"),
  list: lazyPreview(loadDataDisplay, "ListPreview"),
  "stat-card": lazyPreview(loadDataDisplay, "StatCardPreview"),
  timeline: lazyPreview(loadDataDisplay, "TimelinePreview"),
  calendar: lazyPreview(loadDataDisplay, "CalendarPreview"),
  rating: lazyPreview(loadDataDisplay, "RatingPreview"),
  carousel: lazyPreview(loadDataDisplay, "CarouselPreview"),
  chart: lazyPreview(loadDataDisplay, "ChartPreview"),
  "diff-viewer": lazyPreview(loadDataDisplay, "DiffViewerPreview"),
  "empty-state": lazyPreview(loadFeedback, "EmptyStatePreview"),
  spinner: lazyPreview(loadFeedback, "SpinnerPreview"),
  banner: lazyPreview(loadFeedback, "BannerPreview"),
  drawer: lazyPreview(loadFeedback, "DrawerPreview"),
  popover: lazyPreview(loadFeedback, "PopoverPreview"),
  "context-menu": lazyPreview(loadFeedback, "ContextMenuPreview"),
  divider: lazyPreview(loadLayout, "DividerPreview"),
  "scroll-area": lazyPreview(loadLayout, "ScrollAreaPreview"),
  stack: lazyPreview(loadLayout, "StackPreview"),
  grid: lazyPreview(loadLayout, "GridPreview"),
  "app-shell": lazyPreview(loadLayout, "AppShellPreview"),
  "accent-switcher": lazyPreview(loadLayout, "AccentSwitcherPreview"),
  kbd: lazyPreview(loadLayout, "KbdPreview"),
  "visually-hidden": lazyPreview(loadLayout, "VisuallyHiddenPreview"),
  "skip-link": lazyPreview(loadLayout, "SkipLinkPreview"),
};

function PreviewFallback({ detailed }: PreviewProps) {
  return (
    <div
      className={
        detailed
          ? "flex min-h-[260px] w-full items-center justify-center"
          : "flex min-h-[180px] w-full items-center justify-center"
      }
    >
      <div className="h-5 w-5 animate-spin rounded-full border-2 border-[var(--accent)] border-t-transparent" />
    </div>
  );
}

export function ExtraComponentPreview({
  id,
  detailed = false,
}: {
  id: ComponentId;
  detailed?: boolean;
}) {
  const Component = previewMap[id];
  if (!Component) return null;

  return (
    <Suspense fallback={<PreviewFallback detailed={detailed} />}>
      <Component detailed={detailed} />
    </Suspense>
  );
}
