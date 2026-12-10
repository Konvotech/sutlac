import path from "node:path";
import { describe, expect, it } from "vitest";
// @ts-expect-error The script is plain JavaScript without type declarations.
import { rewriteImports } from "./fix-imports.mjs";

const root = path.join(path.sep, "repo", "packages", "ui", "src");

describe("shadcn import rewriting", () => {
  it("turns aliased self-imports into relative .js imports", () => {
    const file = path.join(root, "components", "date-picker.tsx");
    const source = [
      'import { Button } from "@/components/button";',
      'import { Badge } from "@konvotech/sutlac/components/badge";',
      'import { Calendar } from "@/components/ui/calendar";',
      'import { cn } from "@/lib/utils";',
      'import { cn as cx } from "@konvotech/sutlac/lib/utils";',
      'import { useIsMobile } from "@konvotech/sutlac/hooks/use-mobile";',
      'import { Check01 } from "@konvotech/sutlac-icons";',
      'import { cn as fromRegistry } from "cn";',
    ].join("\n");

    expect(rewriteImports(file, source, root).split("\n")).toEqual([
      'import { Button } from "./button.js";',
      'import { Badge } from "./badge.js";',
      'import { Calendar } from "./calendar.js";',
      'import { cn } from "../lib/utils.js";',
      'import { cn as cx } from "../lib/utils.js";',
      'import { useIsMobile } from "../hooks/use-mobile.js";',
      'import { Check01 } from "@konvotech/sutlac-icons";',
      'import { cn as fromRegistry } from "../lib/utils.js";',
    ]);
  });
});
