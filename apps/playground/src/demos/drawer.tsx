import { Button } from "@konvotech/sutlac/components/button";
import {
  Drawer,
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
    </Row>
  );
}
