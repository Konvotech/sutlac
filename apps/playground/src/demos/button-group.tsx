import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Edit02,
  MessageSquare,
  Plus01,
  Search01,
} from "@konvotech/sutlac-icons";
import { HarnessIcon } from "@konvotech/sutlac/components/brand-icon";
import { Button } from "@konvotech/sutlac/components/button";
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@konvotech/sutlac/components/button-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@konvotech/sutlac/components/dropdown-menu";
import { Input } from "@konvotech/sutlac/components/input";
import { Row } from "./row.js";

export function ButtonGroupDemo() {
  return (
    <div className="grid gap-4">
      <Row>
        <ButtonGroup>
          <Button variant="outline" size="icon" aria-label="Previous">
            <ArrowLeft />
          </Button>
          <Button variant="outline">Archive</Button>
          <Button variant="outline">Report</Button>
          <Button variant="outline" size="icon" aria-label="Next">
            <ArrowRight />
          </Button>
        </ButtonGroup>
        <ButtonGroup>
          <Button variant="secondary">Save</Button>
          <ButtonGroupSeparator />
          <Button variant="secondary" size="icon" aria-label="More options">
            <Plus01 />
          </Button>
        </ButtonGroup>
      </Row>
      {/* The split button: an action, a line in the buttons' colour, and a menu of its variants. */}
      <Row>
        <ButtonGroup aria-label="Fix">
          <Button size="sm">Fix</Button>
          <ButtonGroupSeparator variant="primary" />
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button size="icon-sm" aria-label="Ways to fix" />}>
              <ChevronDown />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem>
                <MessageSquare />
                Ask in the chat
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Edit02 />
                Start a run
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </ButtonGroup>
        <ButtonGroup shape="pill" aria-label="Merge">
          <Button>Merge pull request</Button>
          <ButtonGroupSeparator variant="primary" />
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button size="icon" aria-label="Merge options" />}>
              <ChevronDown />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem>Squash and merge</DropdownMenuItem>
              <DropdownMenuItem>Rebase and merge</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </ButtonGroup>
        {/* A ghost text segment: a label or a mark next to ghost buttons, with no box of its own. */}
        <ButtonGroup shape="pill" aria-label="Agent" className="items-center">
          <ButtonGroupText variant="ghost" className="h-6 pr-0 pl-2">
            <HarnessIcon harness="claude" size={14} label="Claude Code" />
          </ButtonGroupText>
          <Button variant="ghost" size="xs">
            Opus · High
            <ChevronDown data-icon="inline-end" />
          </Button>
        </ButtonGroup>
      </Row>
      <ButtonGroup className="max-w-sm">
        <ButtonGroupText>https://</ButtonGroupText>
        <Input placeholder="example.com" aria-label="Domain" />
        <Button variant="outline" size="icon" aria-label="Search">
          <Search01 />
        </Button>
      </ButtonGroup>
      <Row>
        <ButtonGroup shape="pill" aria-label="Pill">
          <Button variant="outline" size="icon" aria-label="Previous">
            <ArrowLeft />
          </Button>
          <Button variant="outline">Archive</Button>
          <Button variant="outline" size="icon" aria-label="Next">
            <ArrowRight />
          </Button>
        </ButtonGroup>
        <ButtonGroup shape="pill" aria-label="Agent">
          <Button variant="outline" size="xs">
            <HarnessIcon harness="claude" size={14} />
            Claude Code
            <ChevronDown data-icon="inline-end" />
          </Button>
          <Button variant="outline" size="xs">
            Opus · High
            <ChevronDown data-icon="inline-end" />
          </Button>
        </ButtonGroup>
        <ButtonGroup shape="pill" className="max-w-xs">
          <Input placeholder="Search" aria-label="Search" />
          <Button variant="outline" size="icon" aria-label="Search">
            <Search01 />
          </Button>
        </ButtonGroup>
      </Row>
      <ButtonGroup orientation="vertical" className="w-fit">
        <Button variant="outline">Top</Button>
        <Button variant="outline">Middle</Button>
        <Button variant="outline">Bottom</Button>
      </ButtonGroup>
    </div>
  );
}
