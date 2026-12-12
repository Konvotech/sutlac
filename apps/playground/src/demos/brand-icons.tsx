import { IssueClosed, IssueOpen } from "@konvotech/sutlac-icons";
import { GitHubIcon } from "@konvotech/sutlac-icons/brands";
import {
  getHarnessIcon,
  getVendorIcon,
  HarnessIcon,
  harnessIds,
  VendorIcon,
  vendorIds,
} from "@konvotech/sutlac/components/brand-icon";
import { cn } from "@konvotech/sutlac/utils";

const SIZES = [16, 20, 24] as const;

const FALLBACKS = [
  { kind: "harness", id: "gemini-cli", label: undefined },
  { kind: "vendor", id: "moonshotai", label: "Moonshot AI" },
  { kind: "vendor", id: "cohere", label: undefined },
] as const;

function Mark({
  kind,
  id,
  size,
  colored,
  label,
}: {
  kind: "harness" | "vendor";
  id: string;
  size: number;
  colored?: boolean;
  label?: string;
}) {
  return kind === "harness" ? (
    <HarnessIcon harness={id} size={size} colored={colored} label={label} />
  ) : (
    <VendorIcon vendor={id} size={size} colored={colored} label={label} />
  );
}

function BrandRow({
  kind,
  id,
  name,
  label,
}: {
  kind: "harness" | "vendor";
  id: string;
  name: string;
  label?: string;
}) {
  return (
    <tr className="border-t first:border-t-0">
      <td className="py-1.5 pr-3">
        <div className="text-sm">{name}</div>
        <div className="font-mono text-xs text-muted-foreground">{id}</div>
      </td>
      {SIZES.map((size) => (
        <td key={size} className="px-2 py-1.5">
          <div className="flex items-center justify-center">
            <Mark kind={kind} id={id} size={size} label={label} />
          </div>
        </td>
      ))}
      <td className="px-2 py-1.5">
        <div className="flex items-center justify-center">
          <Mark kind={kind} id={id} size={20} colored={false} label={label} />
        </div>
      </td>
    </tr>
  );
}

function ThemePanel({ theme }: { theme: "light" | "dark" }) {
  return (
    <div
      className={cn(
        "min-w-0 flex-1 rounded-lg border bg-background p-4 text-foreground",
        theme === "dark" ? "dark" : "playground-light-theme",
      )}
      data-theme-panel={theme}
    >
      <h3 className="mb-2 text-sm font-semibold capitalize">{theme} theme</h3>
      <table className="w-full">
        <thead>
          <tr className="text-xs text-muted-foreground">
            <th className="pb-1 text-left font-normal">Brand</th>
            {SIZES.map((size) => (
              <th key={size} className="px-2 pb-1 font-normal">
                {size}px
              </th>
            ))}
            <th className="px-2 pb-1 font-normal">mono</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan={5} className="pt-2 pb-1 text-xs font-medium text-muted-foreground">
              HarnessIcon
            </td>
          </tr>
          {harnessIds.map((id) => (
            <BrandRow key={id} kind="harness" id={id} name={getHarnessIcon(id)?.label ?? id} />
          ))}
          <BrandRow kind="harness" id="claude" name="Alias of claude-code" />
          <tr>
            <td colSpan={5} className="pt-3 pb-1 text-xs font-medium text-muted-foreground">
              VendorIcon
            </td>
          </tr>
          {vendorIds.map((id) => (
            <BrandRow key={id} kind="vendor" id={id} name={getVendorIcon(id)?.label ?? id} />
          ))}
          <tr>
            <td colSpan={5} className="pt-3 pb-1 text-xs font-medium text-muted-foreground">
              Unknown ids (monogram fallback)
            </td>
          </tr>
          {FALLBACKS.map(({ kind, id, label }) => (
            <BrandRow key={id} kind={kind} id={id} name={label ?? id} label={label} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function BrandIconsDemo() {
  return (
    <div className="grid gap-4">
      <p className="text-sm text-muted-foreground">
        Logos from <code className="font-mono">@konvotech/sutlac-icons/brands</code>, through{" "}
        <code className="font-mono">HarnessIcon</code> and{" "}
        <code className="font-mono">VendorIcon</code>: brand colour when the brand has one,
        otherwise <code className="font-mono">text-foreground</code>. The last column passes{" "}
        <code className="font-mono">colored={"{false}"}</code>.
      </p>
      <div className="flex flex-col gap-4 lg:flex-row">
        <ThemePanel theme="light" />
        <ThemePanel theme="dark" />
      </div>
      {/* Not a harness or a vendor: GitHub's mark, straight from the brands set, and the icons
          for an issue's state. */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
        <span className="flex items-center gap-2">
          <GitHubIcon size={18} />
          <code className="font-mono text-xs">GitHubIcon</code>
        </span>
        <span className="flex items-center gap-2">
          <IssueOpen className="size-4 text-success" title="Open issue" />
          <code className="font-mono text-xs">IssueOpen</code>
        </span>
        <span className="flex items-center gap-2">
          <IssueClosed className="size-4 text-chart-4" title="Closed issue" />
          <code className="font-mono text-xs">IssueClosed</code>
        </span>
      </div>
    </div>
  );
}
