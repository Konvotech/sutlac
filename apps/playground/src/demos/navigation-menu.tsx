import * as React from "react";
import { AlertCircle } from "@konvotech/sutlac-icons";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@konvotech/sutlac/components/navigation-menu";

const components = [
  { title: "Alert dialog", description: "A modal dialog that interrupts the user." },
  { title: "Hover card", description: "Preview content available behind a link." },
  { title: "Progress", description: "Shows the completion progress of a task." },
  { title: "Tabs", description: "Layered sections of content, one at a time." },
];

function ListItem({ title, children, ...props }: React.ComponentProps<"li"> & { title: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink href="#navigation-menu">
        <div className="flex flex-col gap-1 text-sm">
          <div className="leading-none font-medium">{title}</div>
          <div className="line-clamp-2 text-muted-foreground">{children}</div>
        </div>
      </NavigationMenuLink>
    </li>
  );
}

export function NavigationMenuDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="w-80">
              <ListItem title="Introduction">
                Components built on Base UI and Tailwind CSS.
              </ListItem>
              <ListItem title="Installation">Install the package from a git tag.</ListItem>
              <ListItem title="Theming">Override tokens after importing the theme.</ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-2 md:grid-cols-2">
              {components.map((component) => (
                <ListItem key={component.title} title={component.title}>
                  {component.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>With icon</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-48">
              <li>
                {["Backlog", "To do", "Done"].map((label) => (
                  <NavigationMenuLink
                    key={label}
                    href="#navigation-menu"
                    className="flex-row items-center gap-2"
                  >
                    <AlertCircle />
                    {label}
                  </NavigationMenuLink>
                ))}
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#navigation-menu" className={navigationMenuTriggerStyle()}>
            Documentation
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
