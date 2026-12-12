import { Button } from "@konvotech/sutlac/components/button";
import {
  Sheet,
  SheetCloseButton,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@konvotech/sutlac/components/sheet";
import { Row } from "./row.js";

const sizes = ["sm", "md", "lg", "xl", "full"] as const;

export function SheetDemo() {
  return (
    <Row>
      {sizes.map((size) => (
        <Sheet key={size}>
          <SheetTrigger render={<Button variant="outline" />}>
            {size === "sm" ? "Open sheet" : `size="${size}"`}
          </SheetTrigger>
          <SheetContent size={size}>
            <SheetHeader>
              <SheetTitle>Settings</SheetTitle>
              <SheetDescription>Adjust your workspace preferences.</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      ))}
      {/* The close button in the sheet's own header row. */}
      <Sheet>
        <SheetTrigger render={<Button variant="outline" />}>Custom header</SheetTrigger>
        <SheetContent size="md" showCloseButton={false} className="gap-0">
          <div className="flex h-12 items-center gap-2 border-b px-3">
            <SheetTitle className="flex-1 truncate">run-128 · Changes</SheetTitle>
            <Button variant="ghost" size="sm">
              Maximise
            </Button>
            <SheetCloseButton label="Close the panel" className="text-muted-foreground" />
          </div>
          <SheetDescription className="p-4">
            The close button sits with the panel's own controls.
          </SheetDescription>
        </SheetContent>
      </Sheet>
    </Row>
  );
}
