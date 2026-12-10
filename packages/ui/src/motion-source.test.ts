import { existsSync, readdirSync, readFileSync } from "node:fs";
import { extname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

// Source-level motion rules for every UI surface. `components/motion.test.tsx` checks the
// rendered classes of the shared controls; this test keeps every other source file and the
// playground to the same rules.

const repositoryRoot = fileURLToPath(new URL("../../..", import.meta.url));
const appsRoot = join(repositoryRoot, "apps");
const sourceRoots = [
  join(repositoryRoot, "packages", "ui", "src"),
  ...readdirSync(appsRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => join(appsRoot, entry.name, "src"))
    .filter((path) => existsSync(path)),
];
const ignoredDirectories = new Set(["dist", "node_modules", ".vite", "__tests__"]);
const testFile = /\.(test|spec)\.tsx?$/;

const MAX_DURATION_MS = 300;

// Durations above the limit that are intentional. Keep this short: each entry needs a reason, and
// the test fails when an entry no longer matches anything.
const durationAllowlist: ReadonlyArray<{ file: string; token: string; reason: string }> = [
  {
    file: "packages/ui/src/components/message-scroller.tsx",
    token: "data-[active=false]:duration-400",
    reason: "the scroll button's exit uses a steep ease-in curve that needs the longer tail",
  },
  {
    file: "packages/ui/src/components/input-otp.tsx",
    token: "duration-1000",
    reason: "the fake caret's blink cycle (shadcn upstream), not a UI transition",
  },
];

const PROPERTY_HINT =
  "list only the properties that change, e.g. `transition-colors`, `transition-opacity`, " +
  "`transition-[opacity,scale]` or `transition-[background-color,border-color,color,box-shadow]` " +
  "(see packages/ui/src/components/motion.test.tsx)";

const broadTransitionRules: ReadonlyArray<{ pattern: RegExp; label: string }> = [
  { pattern: /(?<![\w-])transition-all(?![\w-])/g, label: "Tailwind `transition-all`" },
  {
    pattern: /(?<![\w-])transition\s*:\s*["'`]?all(?![\w-])/g,
    label: "CSS `transition: all`",
  },
  {
    pattern: /(?<![\w-])(?:transition-property|transitionProperty)\s*:\s*["'`]?all(?![\w-])/g,
    label: "CSS `transition-property: all`",
  },
];

const durationPattern = /(?<![\w-])duration-(\d+|\[[^\]\s]+\])(?![\w-])/g;

type MotionViolation = { file: string; line: number; message: string };

function sourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return ignoredDirectories.has(entry.name) ? [] : sourceFiles(path);
    if (![".ts", ".tsx"].includes(extname(entry.name)) || testFile.test(entry.name)) return [];
    return [path];
  });
}

/** Returns the duration in milliseconds, or undefined when the value is not a plain time. */
function durationMs(value: string): number | undefined {
  if (/^\d+$/.test(value)) return Number(value);
  const arbitrary = /^\[(\d*\.?\d+)(ms|s)\]$/.exec(value);
  if (!arbitrary) return undefined;
  const amount = Number(arbitrary[1]);
  return arbitrary[2] === "s" ? amount * 1000 : amount;
}

function tokenAt(text: string, index: number): string {
  const start = text.slice(0, index).search(/[^\s"'`]*$/);
  const end = text.slice(index).search(/[\s"'`]|$/);
  return text.slice(start, index + end);
}

function findMotionViolations(file: string, text: string): MotionViolation[] {
  const violations: MotionViolation[] = [];
  text.split("\n").forEach((content, index) => {
    const line = index + 1;
    for (const { pattern, label } of broadTransitionRules) {
      const count = content.match(pattern)?.length ?? 0;
      for (let found = 0; found < count; found += 1) {
        violations.push({
          file,
          line,
          message: `${file}:${line}: ${label} animates every property, including layout; ${PROPERTY_HINT}.`,
        });
      }
    }
    for (const match of content.matchAll(durationPattern)) {
      const ms = durationMs(match[1]!);
      if (ms === undefined || ms <= MAX_DURATION_MS) continue;
      const token = tokenAt(content, match.index);
      if (durationAllowlist.some((entry) => entry.file === file && entry.token === token)) continue;
      violations.push({
        file,
        line,
        message:
          `${file}:${line}: \`${token}\` is ${ms}ms; UI transitions must be at most ` +
          `${MAX_DURATION_MS}ms. Use \`duration-150\`, \`duration-200\` or \`duration-300\`.`,
      });
    }
  });
  return violations;
}

function scanSources() {
  const files = sourceRoots.flatMap(sourceFiles);
  return files.map((path) => {
    const file = relative(repositoryRoot, path).split(sep).join("/");
    return { file, text: readFileSync(path, "utf8") };
  });
}

describe("motion rules in UI source", () => {
  const sources = scanSources();

  it("scans the shared UI package and the playground", () => {
    expect(sources.length).toBeGreaterThan(40);
    expect(sources.some(({ file }) => file.startsWith("packages/ui/src/"))).toBe(true);
    expect(sources.some(({ file }) => file.startsWith("apps/playground/src/"))).toBe(true);
    expect(sources.some(({ file }) => testFile.test(file))).toBe(false);
  });

  it("does not use broad transitions or durations above 300ms", () => {
    const messages = sources.flatMap(({ file, text }) =>
      findMotionViolations(file, text).map((violation) => violation.message),
    );
    expect(messages).toEqual([]);
  });

  it("keeps every duration allowlist entry in use", () => {
    const stale = durationAllowlist.filter(
      ({ file, token }) =>
        !sources.some((source) => source.file === file && source.text.includes(token)),
    );
    expect(stale).toEqual([]);
  });

  it("reports file and line with a replacement for each kind of violation", () => {
    const sample = [
      'const a = "flex transition-all duration-200";',
      'const b = "hover:transition-all";',
      "const c = `.x { transition: all 200ms ease; }`;",
      'const d = { transition: "all 150ms" };',
      'const e = "[transition-property:all]";',
      'const f = { transitionProperty: "all" };',
      'const g = "transition-colors duration-500";',
      'const h = "data-[open]:duration-[450ms] duration-[0.5s]";',
    ].join("\n");
    const violations = findMotionViolations("apps/example/src/sample.tsx", sample);

    expect(violations.map(({ line }) => line)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 8]);
    expect(violations[0]!.message).toMatch(/^apps\/example\/src\/sample\.tsx:1: /);
    expect(violations[0]!.message).toContain("transition-colors");
    expect(violations[6]!.message).toContain("`duration-500` is 500ms");
    expect(violations[6]!.message).toContain("duration-200");
    expect(violations[7]!.message).toContain("`data-[open]:duration-[450ms]` is 450ms");
    expect(violations[8]!.message).toContain("`duration-[0.5s]` is 500ms");
  });

  it("allows narrow transitions and short durations", () => {
    const sample = [
      'const a = "transition-[opacity,scale,filter] duration-200 motion-reduce:transition-none";',
      'const b = "transition-colors duration-300 delay-500";',
      'const c = "duration-(--custom) duration-[var(--icon-swap-dur)] [animation-duration:2s]";',
      "const d = `.x { transition: opacity 150ms; transition-property: transform; }`;",
      'const e = "transition-allowed";',
    ].join("\n");

    expect(findMotionViolations("apps/example/src/sample.tsx", sample)).toEqual([]);
  });
});
