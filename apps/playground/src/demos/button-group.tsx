import { ArrowLeft, ArrowRight, Plus01, Search01 } from "@konvotech/sutlac-icons";
import { Button } from "@konvotech/sutlac/components/button";
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@konvotech/sutlac/components/button-group";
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
          <Button>Save</Button>
          <ButtonGroupSeparator />
          <Button size="icon" aria-label="More options">
            <Plus01 />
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
      <ButtonGroup orientation="vertical" className="w-fit">
        <Button variant="outline">Top</Button>
        <Button variant="outline">Middle</Button>
        <Button variant="outline">Bottom</Button>
      </ButtonGroup>
    </div>
  );
}
