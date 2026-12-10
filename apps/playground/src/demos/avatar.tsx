import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@konvotech/sutlac/components/avatar";
import { Row } from "./row.js";

// An inline SVG, so the playground does not fetch images from the network.
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#d6c7b5"/><circle cx="20" cy="15" r="7" fill="#8a6f55"/><path d="M6 40c2-9 8-13 14-13s12 4 14 13z" fill="#8a6f55"/></svg>',
)}`;

export function AvatarDemo() {
  return (
    <div className="grid gap-4">
      <Row>
        <Avatar size="sm">
          <AvatarImage src={portrait} alt="Ada" />
          <AvatarFallback>AD</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage src={portrait} alt="Ada" />
          <AvatarFallback>AD</AvatarFallback>
        </Avatar>
        <Avatar size="lg">
          <AvatarImage src={portrait} alt="Ada" />
          <AvatarFallback>AD</AvatarFallback>
          <AvatarBadge className="bg-green-600 dark:bg-green-800" />
        </Avatar>
        <Avatar>
          <AvatarFallback>GL</AvatarFallback>
        </Avatar>
      </Row>
      <AvatarGroup>
        <Avatar>
          <AvatarImage src={portrait} alt="Ada" />
          <AvatarFallback>AD</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>GL</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>KT</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+3</AvatarGroupCount>
      </AvatarGroup>
    </div>
  );
}
