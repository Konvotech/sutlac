import { Button } from "@konvotech/sutlac/components/button";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@konvotech/sutlac/components/drawer";
import { Row } from "./row.js";

const sides = ["down", "right"] as const;

export function DrawerDemo() {
  return (
    <Row>
      {sides.map((side) => (
        <Drawer key={side} swipeDirection={side} showSwipeHandle={side === "down"}>
          <DrawerTrigger render={<Button variant="outline" />}>
            {side === "down" ? "Open drawer" : "Open from the right"}
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Move goal</DrawerTitle>
              <DrawerDescription>Set your daily activity goal.</DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 p-4">
              <div className="rounded-md bg-muted group-data-[swipe-axis=x]/drawer-popup:size-full group-data-[swipe-axis=y]/drawer-popup:h-40" />
            </div>
            <DrawerFooter>
              <Button>Submit</Button>
              <DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ))}
      {/* Snap points: the body scrolls within the visible part, the footer stays on screen. */}
      <Drawer snapPoints={[0.5, 0.95]} showSwipeHandle>
        <DrawerTrigger render={<Button variant="outline" />}>Snap points</DrawerTrigger>
        <DrawerContent fitSnapPoint>
          <DrawerHeader>
            <DrawerTitle>Changed files</DrawerTitle>
            <DrawerDescription>Drag up for more room.</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            {Array.from({ length: 24 }, (_, index) => (
              <div key={index} className="rounded-md bg-muted px-3 py-2 text-sm">
                src/file-{index + 1}.ts
              </div>
            ))}
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose render={<Button />}>Done</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </Row>
  );
}
