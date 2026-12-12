import { GitBranch01 } from "@konvotech/sutlac-icons";
import { CopyValue } from "@konvotech/sutlac/components/copy-value";

export function CopyValueDemo() {
  return (
    <div className="grid gap-3 text-sm">
      <p>
        The run pushed to{" "}
        <CopyValue
          value="golem/fix-login-redirect"
          label="Copy branch name"
          copiedMessage="Branch name copied"
          icon={<GitBranch01 />}
          className="font-mono text-xs"
        />{" "}
        and is waiting for review.
      </p>
      <p className="text-muted-foreground">
        Run id:{" "}
        <CopyValue
          value="run_0199c2f4-7a61-7c3e-b2d5-5f0e9a1c44d2"
          label="Copy run id"
          copiedMessage="Run id copied"
          className="font-mono text-xs"
        >
          run_0199c2f4
        </CopyValue>
      </p>
      <p className="text-muted-foreground">
        Without the glyph or the toast:{" "}
        <CopyValue
          value="npm run build"
          hint={false}
          notify={false}
          className="font-mono text-xs"
        />
      </p>
      <div className="max-w-48 rounded-md border px-2 py-1">
        {/* A long value truncates inside its box; the whole value is copied. */}
        <CopyValue
          value="golem/a-very-long-branch-name-that-does-not-fit"
          label="Copy branch name"
          className="font-mono text-xs"
        />
      </div>
    </div>
  );
}
