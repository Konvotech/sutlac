import { GitBranch01 } from "@konvotech/sutlac-icons";
import { Badge } from "@konvotech/sutlac/components/badge";
import { CopyValue } from "@konvotech/sutlac/components/copy-value";
import {
  DescriptionDetails,
  DescriptionHint,
  DescriptionItem,
  DescriptionList,
  DescriptionTerm,
} from "@konvotech/sutlac/components/description-list";

export function DescriptionListDemo() {
  return (
    <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
      <DescriptionList variant="card">
        <DescriptionItem>
          <DescriptionTerm>Status</DescriptionTerm>
          <DescriptionDetails>
            <Badge variant="success" dot>
              Done
            </Badge>
          </DescriptionDetails>
        </DescriptionItem>
        <DescriptionItem>
          <DescriptionTerm>Branch</DescriptionTerm>
          <DescriptionDetails>
            <CopyValue
              value="golem/fix-login-redirect-on-safari"
              label="Copy branch name"
              copiedMessage="Branch name copied"
              icon={<GitBranch01 />}
              className="font-mono text-xs"
            />
          </DescriptionDetails>
        </DescriptionItem>
        <DescriptionItem>
          <DescriptionTerm>Started</DescriptionTerm>
          <DescriptionDetails>12 Dec 2026, 10:24</DescriptionDetails>
        </DescriptionItem>
        <DescriptionItem>
          <DescriptionTerm>Cost</DescriptionTerm>
          <DescriptionDetails className="font-medium tabular-nums">$1.82</DescriptionDetails>
        </DescriptionItem>
      </DescriptionList>
      <div className="grid gap-6">
        <DescriptionList className="max-w-64">
          <DescriptionItem>
            <DescriptionTerm>Input</DescriptionTerm>
            <DescriptionDetails className="font-medium tabular-nums">12,480</DescriptionDetails>
          </DescriptionItem>
          <DescriptionItem>
            <DescriptionTerm>Output</DescriptionTerm>
            <DescriptionDetails className="font-medium tabular-nums">3,912</DescriptionDetails>
          </DescriptionItem>
          <DescriptionItem>
            <DescriptionTerm>Cache hits</DescriptionTerm>
            <DescriptionDetails className="font-medium tabular-nums">
              84% <DescriptionHint>of input</DescriptionHint>
            </DescriptionDetails>
          </DescriptionItem>
        </DescriptionList>
        <DescriptionList layout="stacked">
          <DescriptionItem>
            <DescriptionTerm>Repository</DescriptionTerm>
            <DescriptionDetails>acme/web</DescriptionDetails>
          </DescriptionItem>
          <DescriptionItem>
            <DescriptionTerm>Prompt</DescriptionTerm>
            <DescriptionDetails>
              Fix the login redirect that loops on Safari and add a test for it.
            </DescriptionDetails>
          </DescriptionItem>
        </DescriptionList>
      </div>
    </div>
  );
}
