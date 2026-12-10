import { FullPageSpinner } from "@konvotech/sutlac/components/full-page-spinner";

export function FullPageSpinnerDemo() {
  // The component fills the viewport (min-h-svh); the demo shrinks it into a box.
  return <FullPageSpinner label="Loading the app" className="min-h-40 rounded-lg border" />;
}
