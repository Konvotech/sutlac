import { ChevronRight, Inbox01, ShieldCheck } from "@konvotech/sutlac-icons";
import { Button } from "@konvotech/sutlac/components/button";
import { toast } from "@konvotech/sutlac/components/sonner";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemLink,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@konvotech/sutlac/components/item";

export function ItemDemo() {
  return (
    <div className="grid max-w-md gap-4">
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>Basic item</ItemTitle>
          <ItemDescription>A simple item with a title and a description.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            Action
          </Button>
        </ItemActions>
      </Item>
      <ItemGroup>
        <Item variant="muted" size="sm" render={<a href="#item" />}>
          <ItemMedia variant="icon">
            <ShieldCheck />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Your profile has been verified.</ItemTitle>
          </ItemContent>
          <ItemActions>
            <ChevronRight className="size-4" />
          </ItemActions>
        </Item>
        <ItemSeparator />
        <Item size="sm">
          <ItemMedia variant="icon">
            <Inbox01 />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>3 unread messages</ItemTitle>
            <ItemDescription>The latest one arrived a minute ago.</ItemDescription>
          </ItemContent>
        </Item>
      </ItemGroup>
      {/* Stretched links: each row is one link, and its button still works. gap-0.5 on the group. */}
      <ItemGroup className="gap-0.5">
        {["Fix the flaky login test", "Upgrade to React 19"].map((title, index) => (
          <Item key={title} size="sm">
            <ItemMedia variant="icon">
              <Inbox01 />
            </ItemMedia>
            <ItemContent>
              <ItemTitle clamp={false}>
                <ItemLink href="#item">{title}</ItemLink>
              </ItemTitle>
              <ItemDescription clamp={false}>
                Run {index + 12} · the whole row is the link, and this description is not cut off
                after two lines however long it gets.
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button
                variant="outline"
                size="xs"
                onClick={() => toast(`Stopped run ${index + 12}`)}
              >
                Stop
              </Button>
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
    </div>
  );
}
