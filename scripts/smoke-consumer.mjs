#!/usr/bin/env node
// Installs the packages into a throwaway Vite + Tailwind CSS v4 app outside the workspace and
// builds it, the way a product repository consumes them. It then checks that the built CSS
// contains classes from components the app does NOT import, which only works when `@source` in
// @konvotech/sutlac/styles.css makes Tailwind scan the package inside node_modules.
//
//   npm run build && node scripts/smoke-consumer.mjs [--keep]
//     Installs the `npm pack` tarballs with npm.
//
//   npm run build && node scripts/smoke-consumer.mjs --git [--pm npm|pnpm] [--keep]
//     The git route: publishes the dist tags with scripts/publish-git-dist.mjs to a temporary bare
//     repository, installs `git+file:///…/sutlac.git#ui-v<version>` with npm or pnpm 9 (through
//     `npx pnpm@9`), then reinstalls from the lockfile. The ui tag depends on
//     `git+https://github.com/Konvotech/sutlac.git#icons-v<version>`; git's `url.<base>.insteadOf`
//     (set through GIT_CONFIG_* variables, so no git config file changes) points that URL at the
//     bare repository, and the script checks that the icons were resolved through it. (pnpm
//     would fetch a public GitHub repository from codeload.github.com; see below.)

import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
  mkdirSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

const { values: options } = parseArgs({
  options: {
    git: { type: "boolean", default: false },
    pm: { type: "string", default: "npm" },
    keep: { type: "boolean", default: false },
  },
});
if (!["npm", "pnpm"].includes(options.pm) || (options.pm === "pnpm" && !options.git)) {
  console.error("Usage: smoke-consumer.mjs [--git [--pm npm|pnpm]] [--keep]");
  process.exit(2);
}

const repo = fileURLToPath(new URL("..", import.meta.url));
const work = mkdtempSync(path.join(tmpdir(), "sutlac-consumer-"));
const packs = path.join(work, "packs");
const app = path.join(work, "app");
mkdirSync(packs);
mkdirSync(path.join(app, "src"), { recursive: true });

const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const npx = process.platform === "win32" ? "npx.cmd" : "npx";
const run = (command, args, cwd, env) =>
  execFileSync(command, args, {
    cwd,
    env: { ...process.env, ...env },
    encoding: "utf8",
    stdio: ["ignore", "pipe", "inherit"],
  });

const GITHUB_URL = "https://github.com/Konvotech/sutlac.git";
const version = JSON.parse(
  readFileSync(path.join(repo, "packages/ui/package.json"), "utf8"),
).version;
let sutlacDependencies;
let gitEnv = {};

if (options.git) {
  const bare = path.join(work, "sutlac.git");
  const bareUrl = pathToFileURL(bare).href;
  console.log(
    run(
      process.execPath,
      [path.join(repo, "scripts/publish-git-dist.mjs"), "--local", bare, "--skip-build"],
      repo,
    ),
  );
  sutlacDependencies = { "@konvotech/sutlac": `git+${bareUrl}#ui-v${version}` };
  // Every way npm and pnpm may spell the GitHub URL (pnpm tries SSH for private repositories).
  const github = [
    GITHUB_URL,
    "ssh://git@github.com/Konvotech/sutlac.git",
    "git@github.com:Konvotech/sutlac.git",
  ];
  const first = Number(process.env.GIT_CONFIG_COUNT ?? 0);
  gitEnv = { GIT_CONFIG_COUNT: String(first + github.length) };
  github.forEach((url, i) => {
    gitEnv[`GIT_CONFIG_KEY_${first + i}`] = `url.${bareUrl}.insteadOf`;
    gitEnv[`GIT_CONFIG_VALUE_${first + i}`] = url;
  });
  if (options.pm === "pnpm") {
    // pnpm checks with an HTTPS request whether a GitHub repository is public, and if it is,
    // locks and downloads https://codeload.github.com/Konvotech/sutlac/tar.gz/<commit> instead
    // of cloning (README: "What the install needs"). The commits made here exist only in the bare
    // repository, so send pnpm's HTTPS requests through a proxy that refuses connections, except
    // those to the registry: github.com is unreachable, pnpm treats the repository as private
    // and clones it over the rewritten SSH URL. npm tries the codeload tarball, gets a 404 and
    // falls back to git on its own.
    const registry = new URL(run(npm, ["config", "get", "registry"], repo).trim()).hostname;
    Object.assign(gitEnv, {
      npm_config_https_proxy: "http://127.0.0.1:1",
      npm_config_noproxy: [registry, process.env.NO_PROXY].filter(Boolean).join(","),
    });
  }
} else {
  run(
    npm,
    [
      "pack",
      "-w",
      "@konvotech/sutlac",
      "-w",
      "@konvotech/sutlac-icons",
      "--pack-destination",
      packs,
    ],
    repo,
  );
  const tarballs = readdirSync(packs);
  const uiTarball = path.join(
    packs,
    tarballs.find((name) => !name.includes("icons")),
  );
  const iconsTarball = path.join(
    packs,
    tarballs.find((name) => name.includes("icons")),
  );
  sutlacDependencies = {
    "@konvotech/sutlac": `file:${uiTarball}`,
    "@konvotech/sutlac-icons": `file:${iconsTarball}`,
  };
}

const workspaceVersion = (name) => {
  const lock = JSON.parse(readFileSync(path.join(repo, "package-lock.json"), "utf8"));
  return lock.packages[`node_modules/${name}`].version;
};
const pinned = (names) => Object.fromEntries(names.map((name) => [name, workspaceVersion(name)]));

writeFileSync(
  path.join(app, "package.json"),
  JSON.stringify(
    {
      name: "sutlac-consumer-smoke",
      private: true,
      type: "module",
      dependencies: {
        ...sutlacDependencies,
        ...pinned([
          "@base-ui/react",
          "react",
          "react-dom",
          "sonner",
          "tailwindcss",
          "tw-animate-css",
        ]),
      },
      devDependencies: pinned(["@tailwindcss/vite", "@vitejs/plugin-react", "vite"]),
    },
    null,
    2,
  ),
);
// A git repository whose .gitignore excludes node_modules, like a real product repository.
writeFileSync(path.join(app, ".gitignore"), "node_modules/\ndist/\n");
execFileSync("git", ["init", "-q"], { cwd: app });
writeFileSync(
  path.join(app, "vite.config.js"),
  `import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
export default defineConfig({ plugins: [react(), tailwindcss()] });
`,
);
writeFileSync(
  path.join(app, "index.html"),
  `<!doctype html><html><body><div id="root"></div><script type="module" src="/src/main.jsx"></script></body></html>\n`,
);
writeFileSync(
  path.join(app, "src", "index.css"),
  `@import "@konvotech/sutlac/styles.css";\n:root { --primary: oklch(0.55 0.2 260); }\n`,
);
writeFileSync(
  path.join(app, "src", "main.jsx"),
  `import { createRoot } from "react-dom/client";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@konvotech/sutlac/components/accordion";
import { Button } from "@konvotech/sutlac/components/button";
import { Checkbox } from "@konvotech/sutlac/components/checkbox";
import { HarnessIcon, VendorIcon } from "@konvotech/sutlac/components/brand-icon";
import { Toaster } from "@konvotech/sutlac/components/sonner";
import { cn } from "@konvotech/sutlac/utils";
import "./index.css";
createRoot(document.getElementById("root")).render(
  <>
    <Button className={cn("m-2")}>Hi</Button>
    <Checkbox aria-label="Agree" />
    <Accordion>
      <AccordionItem value="a">
        <AccordionTrigger>Question</AccordionTrigger>
        <AccordionContent>Answer</AccordionContent>
      </AccordionItem>
    </Accordion>
    <HarnessIcon harness="claude-code" />
    <VendorIcon vendor="openai" />
    <VendorIcon vendor="unknown-vendor" />
    <Toaster />
  </>,
);
`,
);

// Install, then reinstall from the lockfile the way CI pipelines and Docker builds do.
const pm =
  options.pm === "pnpm"
    ? (args) => run(npx, ["--yes", "pnpm@9", ...args], app, gitEnv)
    : (args) => run(npm, args, app, gitEnv);
if (options.pm === "pnpm") {
  console.log(`pnpm ${pm(["--version"]).trim()}`);
  pm(["install", "--no-frozen-lockfile", "--reporter=append-only"]);
  rmSync(path.join(app, "node_modules"), { recursive: true, force: true });
  pm(["install", "--frozen-lockfile", "--reporter=append-only"]);
  pm(["exec", "vite", "build"]);
} else {
  pm(["install", "--no-audit", "--no-fund", "--prefer-offline"]);
  if (options.git) {
    rmSync(path.join(app, "node_modules"), { recursive: true, force: true });
    pm(["ci", "--no-audit", "--no-fund", "--prefer-offline"]);
  }
  pm(["exec", "--", "vite", "build"]);
}

const assets = path.join(app, "dist", "assets");
const css = readFileSync(
  path.join(
    assets,
    readdirSync(assets).find((n) => n.endsWith(".css")),
  ),
  "utf8",
);
const expected = {
  "button.tsx (imported)": ".active\\:not-aria-\\[haspopup\\]\\:translate-y-px",
  "attachment.tsx (not imported)": ".group-data-\\[state\\=processing\\]\\/attachment\\:shimmer",
  "switch.tsx (not imported)": ".data-checked\\:bg-primary",
  "sidebar.tsx (styles.css rule)": ".t-icon-swap",
  // From the vendored shadcn.css: its data-checked variant and no-scrollbar utility.
  "shadcn.css (custom variant)": "[data-checked]:not([data-checked=false])",
  "shadcn.css (utility)": ".no-scrollbar{",
  // Not imported, and their optional peers (react-day-picker, shiki) are not installed.
  "calendar.tsx (not imported, peer missing)": ".data-\\[selected-single\\=true\\]\\:bg-primary",
  "code-block.tsx (not imported, peer missing)": ".group-data-\\[size\\=sm\\]\\/code-block\\:px-3",
};
let failed = false;
// The app installs none of the optional peers of the components it does not use, and still builds.
const optionalPeers = [
  "@shadcn/react",
  "cmdk",
  "embla-carousel-react",
  "input-otp",
  "react-day-picker",
  "react-resizable-panels",
  "recharts",
  "shiki",
];
const pnpmStore = path.join(app, "node_modules", ".pnpm");
const pnpmEntries = options.pm === "pnpm" ? readdirSync(pnpmStore) : [];
const isInstalled = (name) =>
  existsSync(path.join(app, "node_modules", name)) ||
  existsSync(path.join(app, "node_modules", "@konvotech", "sutlac", "node_modules", name)) ||
  pnpmEntries.some((entry) => entry.startsWith(`${name.replace("/", "+")}@`));
for (const name of optionalPeers) {
  const installed = isInstalled(name);
  failed ||= installed;
  console.log(`${installed ? "INSTALLED" : "ok     "} optional peer ${name} not installed`);
}
// styles.css uses the vendored copy of shadcn/tailwind.css, so the shadcn CLI is not a peer.
const shadcnInstalled = isInstalled("shadcn");
failed ||= shadcnInstalled;
console.log(`${shadcnInstalled ? "INSTALLED" : "ok     "} shadcn (the CLI) not installed`);
for (const [source, selector] of Object.entries(expected)) {
  const ok = css.includes(selector);
  failed ||= !ok;
  console.log(`${ok ? "ok     " : "MISSING"} ${selector}  (${source})`);
}
const overrideAfterTheme =
  css.lastIndexOf("--primary:oklch(55% .2 260)") > css.indexOf("--primary:#1c1b19");
console.log(
  `${overrideAfterTheme ? "ok     " : "MISSING"} app token override comes after the theme`,
);
failed ||= !overrideAfterTheme;
// brand-icon imports @konvotech/sutlac-icons/brands, so the icons package's subpath export has to
// resolve from the installed ui package: the Claude spark's colour ends up in the bundle.
const js = readdirSync(assets)
  .filter((n) => n.endsWith(".js"))
  .map((n) => readFileSync(path.join(assets, n), "utf8"))
  .join("\n");
const brandIconsBundled = js.includes("#d97757");
console.log(
  `${brandIconsBundled ? "ok     " : "MISSING"} brand icons from @konvotech/sutlac-icons/brands bundled`,
);
failed ||= !brandIconsBundled;

if (options.git) {
  // The icons must come from their dist tag through the GitHub URL in the ui tag's package.json.
  // npm locks the commit; pnpm 9 locks the annotated tag object that the tag points at.
  const tag = `icons-v${version}`;
  const bare = path.join(work, "sutlac.git");
  const shas = [`${tag}^{commit}`, tag].map((rev) => run("git", ["rev-parse", rev], bare).trim());
  const lockfile = readFileSync(
    path.join(app, options.pm === "pnpm" ? "pnpm-lock.yaml" : "package-lock.json"),
    "utf8",
  );
  const iconsResolved =
    options.pm === "pnpm"
      ? lockfile.match(/^ {2}'?@konvotech\/sutlac-icons@([^'(\s]+)/m)?.[1]
      : JSON.parse(lockfile).packages["node_modules/@konvotech/sutlac-icons"]?.resolved;
  const [url, sha] = (iconsResolved ?? "").split("#");
  const throughGitHub = /github\.com[:/]Konvotech\/sutlac\.git$/.test(url) && shas.includes(sha);
  console.log(
    `${throughGitHub ? "ok     " : "WRONG  "} @konvotech/sutlac-icons locked as ${iconsResolved}`,
  );
  console.log(`        (${tag}: commit ${shas[0]}, tag object ${shas[1]})`);
  failed ||= !throughGitHub;
}

if (options.keep) console.log(`Kept ${work}`);
else rmSync(work, { recursive: true, force: true });
if (failed) process.exit(1);
