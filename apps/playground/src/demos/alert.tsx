import { AlertTriangle, InformationCircleContained } from "@konvotech/sutlac-icons";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@konvotech/sutlac/components/alert";
import { Button } from "@konvotech/sutlac/components/button";

export function AlertDemo() {
  return (
    <div className="grid gap-3">
      <Alert>
        <InformationCircleContained />
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>Tokens can be overridden after importing the theme.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <AlertTriangle />
        <AlertTitle>Sandbox expires in 10 minutes</AlertTitle>
        <AlertDescription>
          Push your branch or extend the sandbox to keep your work.
        </AlertDescription>
        <AlertAction>
          <Button size="xs" variant="outline">
            Extend
          </Button>
        </AlertAction>
      </Alert>
      {/* The title is an h3; the actions are in the flow, under the description. */}
      <Alert variant="destructive">
        <AlertTriangle />
        <AlertTitle render={<h3 />}>Build failed</AlertTitle>
        <AlertDescription>
          The sandbox ran out of memory while installing packages.
        </AlertDescription>
        <AlertAction placement="below">
          <Button size="sm" variant="outline">
            Retry
          </Button>
          <Button size="sm" variant="ghost">
            Open the logs
          </Button>
        </AlertAction>
      </Alert>
    </div>
  );
}
