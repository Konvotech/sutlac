import { ChevronRight, Inbox01, ShieldCheck } from "@konvotech/sutlac-icons";
import { Button } from "@konvotech/sutlac/components/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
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
    </div>
  );
}
