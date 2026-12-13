import * as React from "react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  FileAttach01,
  Folder,
  Home01,
  Inbox01,
  Menu01,
  Search01,
  Star01,
  Trash01,
  X01 as X,
} from "@konvotech/sutlac-icons";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@konvotech/sutlac/components/alert-dialog";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@konvotech/sutlac/components/attachment";
import { Badge } from "@konvotech/sutlac/components/badge";
import { Bubble, BubbleContent, BubbleGroup } from "@konvotech/sutlac/components/bubble";
import { Button } from "@konvotech/sutlac/components/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@konvotech/sutlac/components/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@konvotech/sutlac/components/chart";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@konvotech/sutlac/components/collapsible";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@konvotech/sutlac/components/context-menu";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@konvotech/sutlac/components/dialog";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@konvotech/sutlac/components/dropdown-menu";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@konvotech/sutlac/components/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@konvotech/sutlac/components/input-group";
import { Input } from "@konvotech/sutlac/components/input";
import { Label } from "@konvotech/sutlac/components/label";
import {
  Message,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@konvotech/sutlac/components/message";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@konvotech/sutlac/components/popover";
import { ProfileAvatar } from "@konvotech/sutlac/components/profile-avatar";
import { ScrollArea } from "@konvotech/sutlac/components/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@konvotech/sutlac/components/select";
import { Separator } from "@konvotech/sutlac/components/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@konvotech/sutlac/components/sidebar";
import { Skeleton } from "@konvotech/sutlac/components/skeleton";
import { toast } from "@konvotech/sutlac/components/sonner";
import { Spinner } from "@konvotech/sutlac/components/spinner";
import { Switch } from "@konvotech/sutlac/components/switch";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@konvotech/sutlac/components/table";
import { Textarea } from "@konvotech/sutlac/components/textarea";
import { useIsMobile } from "@konvotech/sutlac/hooks/use-mobile";
import { Row } from "./demos/row.js";
import { AccordionDemo } from "./demos/accordion.js";
import { AspectRatioDemo } from "./demos/aspect-ratio.js";
import { AvatarDemo } from "./demos/avatar.js";
import { BrandIconsDemo } from "./demos/brand-icons.js";
import { BreadcrumbDemo } from "./demos/breadcrumb.js";
import { ButtonGroupDemo } from "./demos/button-group.js";
import { CalendarDemo } from "./demos/calendar.js";
import { CarouselDemo } from "./demos/carousel.js";
import { CheckboxDemo } from "./demos/checkbox.js";
import { CodeBlockDemo } from "./demos/code-block.js";
import { ComboboxDemo } from "./demos/combobox.js";
import { ConfirmDialogDemo } from "./demos/confirm-dialog.js";
import { DirectionDemo } from "./demos/direction.js";
import { DrawerDemo } from "./demos/drawer.js";
import { ErrorStateDemo } from "./demos/error-state.js";
import { ExtraIconsDemo } from "./demos/extra-icons.js";
import { FileButtonDemo } from "./demos/file-button.js";
import { FormFieldDemo } from "./demos/form-field.js";
import { FullPageSpinnerDemo } from "./demos/full-page-spinner.js";
import { HoverCardDemo } from "./demos/hover-card.js";
import { InputOtpDemo } from "./demos/input-otp.js";
import { ItemDemo } from "./demos/item.js";
import { KbdDemo } from "./demos/kbd.js";
import { MenubarDemo } from "./demos/menubar.js";
import { MessageScrollerDemo } from "./demos/message-scroller.js";
import { ModelPickerDemo } from "./demos/model-picker.js";
import { NativeSelectDemo } from "./demos/native-select.js";
import { NavigationMenuDemo } from "./demos/navigation-menu.js";
import { PageDemo } from "./demos/page.js";
import { PaginationDemo } from "./demos/pagination.js";
import { RangePaginationDemo } from "./demos/range-pagination.js";
import { PromptDialogDemo } from "./demos/prompt-dialog.js";
import { QuestionnaireDemo } from "./demos/questionnaire.js";
import { RadioGroupDemo } from "./demos/radio-group.js";
import { ResizableDemo } from "./demos/resizable.js";
import { SliderDemo } from "./demos/slider.js";
import { ToggleDemo, ToggleGroupDemo } from "./demos/toggle.js";
import { TraceDemo } from "./demos/trace.js";
import { ButtonDemo } from "./demos/button.js";
import { TabsDemo } from "./demos/tabs.js";
import { TooltipDemo } from "./demos/tooltip.js";
import { CommandDemo } from "./demos/command.js";
import { MarkerDemo } from "./demos/marker.js";
import { BadgeDemo } from "./demos/badge.js";
import { AlertDemo } from "./demos/alert.js";
import { EmptyDemo } from "./demos/empty.js";
import { SheetDemo } from "./demos/sheet.js";
import { ProgressDemo } from "./demos/progress.js";
import { DescriptionListDemo } from "./demos/description-list.js";
import { CopyValueDemo } from "./demos/copy-value.js";
import { SearchFieldDemo } from "./demos/search-field.js";
import { ResponsivePickerDemo } from "./demos/responsive-picker.js";
import { TypingIndicatorDemo } from "./demos/typing-indicator.js";
import { StatusGlyphDemo } from "./demos/status-glyph.js";
import { StringsDemo } from "./demos/strings.js";

function AlertDialogDemo() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive" />}>
        Delete project
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
          <AlertDialogDescription>
            This removes the project and its history. It cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function AttachmentDemo() {
  return (
    <AttachmentGroup>
      <Attachment>
        <AttachmentMedia>
          <FileAttach01 />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>quarterly-report.pdf</AttachmentTitle>
          <AttachmentDescription>2.4 MB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove">
            <X />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment state="uploading">
        <AttachmentMedia>
          <Spinner />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>screenshot.png</AttachmentTitle>
          <AttachmentDescription>Uploading…</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </AttachmentGroup>
  );
}

function BubbleDemo() {
  return (
    <BubbleGroup>
      <Bubble>
        <BubbleContent>Hi! Can you summarise the meeting notes?</BubbleContent>
      </Bubble>
      <Bubble variant="secondary" align="end" className="self-end">
        <BubbleContent>Sure, here are the three decisions we made.</BubbleContent>
      </Bubble>
      {/* Not picked up yet: a queued message, a prompt waiting for its run. */}
      <Bubble variant="pending" align="end" className="self-end">
        <BubbleContent>Also list who owns each of them.</BubbleContent>
      </Bubble>
    </BubbleGroup>
  );
}

function CardDemo() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Team plan</CardTitle>
        <CardDescription>Everything your team needs.</CardDescription>
        <CardAction>
          <Badge variant="secondary">Popular</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="text-sm">Unlimited projects and shared workspaces.</CardContent>
      <CardFooter>
        <Button className="w-full">Upgrade</Button>
      </CardFooter>
    </Card>
  );
}

const chartData = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
];
const chartConfig = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-2)" },
} satisfies ChartConfig;

function ChartDemo() {
  return (
    <div className="grid grid-cols-1 gap-4">
      {/* The categorical palette, in order: each at least 3:1 on the page and the card. */}
      <Row>
        {[1, 2, 3, 4, 5].map((slot) => (
          <span key={slot} className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="size-4 rounded-sm" style={{ background: `var(--chart-${slot})` }} />
            chart-{slot}
          </span>
        ))}
      </Row>
      <ChartContainer config={chartConfig} className="h-56 w-full">
        <BarChart accessibilityLayer data={chartData}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
          <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
        </BarChart>
      </ChartContainer>
    </div>
  );
}

function CollapsibleDemo() {
  return (
    <Collapsible className="flex max-w-sm flex-col gap-2">
      <CollapsibleTrigger render={<Button variant="outline" size="sm" className="w-fit" />}>
        Toggle details
      </CollapsibleTrigger>
      <CollapsibleContent className="rounded-md border px-3 py-2 text-sm">
        Collapsible content built on Base UI.
      </CollapsibleContent>
    </Collapsible>
  );
}

function ContextMenuDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-28 w-full max-w-sm items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          Back
          <ContextMenuShortcut>⌘[</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>Reload</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Edit profile</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Changes are saved when you press Save.</DialogDescription>
        </DialogHeader>
        <Field>
          <FieldLabel htmlFor="dialog-name">Name</FieldLabel>
          <Input id="dialog-name" defaultValue="Ada Lovelace" />
        </Field>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Save</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function DropdownMenuDemo() {
  const [showStatus, setShowStatus] = React.useState(true);
  const [compact, setCompact] = React.useState(false);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>Open menu</DropdownMenuTrigger>
      <DropdownMenuContent className="w-52">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My account</DropdownMenuLabel>
          <DropdownMenuItem>
            Profile
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>Billing</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        {/* A checkbox item keeps the menu open; with closeOnClick it closes like a plain item. */}
        <DropdownMenuCheckboxItem checked={showStatus} onCheckedChange={setShowStatus}>
          Show status bar
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={compact} onCheckedChange={setCompact} closeOnClick>
          Compact rows (closes)
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function FieldDemo() {
  return (
    <FieldSet className="max-w-sm">
      <FieldLegend>Notifications</FieldLegend>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="field-email">Email</FieldLabel>
          <Input id="field-email" type="email" placeholder="you@example.com" />
          <FieldDescription>We only send product updates.</FieldDescription>
        </Field>
        <Field orientation="horizontal">
          <Switch id="field-weekly" defaultChecked />
          <FieldLabel htmlFor="field-weekly">Weekly digest</FieldLabel>
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}

function InputGroupDemo() {
  return (
    <InputGroup className="max-w-sm">
      <InputGroupAddon>
        <Search01 />
      </InputGroupAddon>
      <InputGroupInput placeholder="Search…" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Go</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}

function InputDemo() {
  return (
    <div className="grid max-w-sm gap-3">
      <Input placeholder="Plain input" />
      <Input placeholder="Disabled" disabled />
      <Input placeholder="Invalid" aria-invalid="true" />
    </div>
  );
}

function LabelDemo() {
  return (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="label-demo">Project name</Label>
      <Input id="label-demo" placeholder="sutlac" />
    </div>
  );
}

function MessageDemo() {
  return (
    <MessageGroup>
      <Message>
        <MessageHeader>Ada</MessageHeader>
        <MessageContent>
          <Bubble>
            <BubbleContent>The build is green again.</BubbleContent>
          </Bubble>
        </MessageContent>
        <MessageFooter>10:42</MessageFooter>
      </Message>
    </MessageGroup>
  );
}

function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Open popover</PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the size of the layer.</PopoverDescription>
        </PopoverHeader>
        <Input placeholder="Width" />
      </PopoverContent>
    </Popover>
  );
}

// An uploaded picture, inline so the playground works offline.
const uploadedPicture =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#2563eb"/><circle cx="20" cy="16" r="7" fill="#bfdbfe"/><path d="M6 40c2-9 8-13 14-13s12 4 14 13Z" fill="#bfdbfe"/></svg>',
  );

function ProfileAvatarDemo() {
  return (
    <Row>
      <ProfileAvatar label="Ada Lovelace" size={40} />
      <ProfileAvatar label="Grace Hopper" size={32} />
      <ProfileAvatar size={24} />
      {/* The uploaded picture; a URL that fails to load falls back to the gradient. */}
      <ProfileAvatar label="Alan Turing" seed="user-42" size={40} imageUrl={uploadedPicture} />
      <ProfileAvatar label="Broken picture" seed="user-43" size={40} imageUrl="/missing.png" />
      {/* Unnamed, with the app's own fallback name. */}
      <ProfileAvatar size={32} fallbackName="ARF user" className="ring-2 ring-primary" />
    </Row>
  );
}

function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-40 max-w-sm rounded-md border">
      <div className="p-3 text-sm">
        {Array.from({ length: 30 }, (_, index) => (
          <div key={index} className="py-1">
            Release v0.{index}.0
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}

const fruits = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Cherry", value: "cherry" },
];

function SelectDemo() {
  return (
    <Select items={fruits} defaultValue="banana">
      <SelectTrigger className="w-48">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {fruits.map((fruit) => (
          <SelectItem key={fruit.value} value={fruit.value}>
            {fruit.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function SeparatorDemo() {
  return (
    <div className="max-w-sm text-sm">
      <div>Above</div>
      <Separator className="my-3" />
      <Row className="h-5">
        <span>Left</span>
        <Separator orientation="vertical" />
        <span>Right</span>
      </Row>
    </div>
  );
}

function SidebarDemo() {
  const isMobile = useIsMobile();
  return (
    <div className="h-80 overflow-hidden rounded-lg border [transform:translateZ(0)]">
      {/* Expanded from 1024px unless the sidebar_state cookie says otherwise; ⌘B / Ctrl+B toggles. */}
      <SidebarProvider className="min-h-full" defaultOpen={{ minWidth: 1024 }}>
        <Sidebar collapsible="icon" className="md:absolute md:h-full">
          <SidebarHeader className="px-3 py-2 text-sm font-semibold group-data-[collapsible=icon]:hidden">
            Workspace
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive tooltip="Home">
                      <Home01 />
                      <span>Home</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Inbox (4 unread)">
                      <Inbox01 />
                      <span>Inbox</span>
                    </SidebarMenuButton>
                    <SidebarMenuBadge collapsed="dot">4</SidebarMenuBadge>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Starred">
                      <Star01 />
                      <span>Starred</span>
                    </SidebarMenuButton>
                    <SidebarMenuBadge variant="dot" />
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton size="lg" tooltip="Projects">
                      <Folder />
                      <span>Projects (lg row)</span>
                    </SidebarMenuButton>
                    <SidebarMenuBadge>12</SidebarMenuBadge>
                  </SidebarMenuItem>
                  {["Drafts", "Sent", "Archive", "Spam", "Trash"].map((label) => (
                    <SidebarMenuItem key={label}>
                      <SidebarMenuButton tooltip={label}>
                        <Trash01 />
                        <span>{label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="gap-3 p-3">
          <Row>
            <SidebarTrigger />
            <SidebarTrigger aria-label="Menu, 4 unread" variant="outline">
              <Menu01 aria-hidden="true" />
              <span
                aria-hidden="true"
                className="absolute top-1 right-1 size-2 rounded-full bg-primary ring-2 ring-background"
              />
            </SidebarTrigger>
            <span className="text-sm text-muted-foreground">
              useIsMobile(): {String(isMobile)}
              {isMobile ? " · a Drawer: swipe it left to close" : ""}
            </span>
          </Row>
          <Input aria-label="Shortcut test" placeholder="Ctrl+B here does not toggle the sidebar" />
          <p className="text-xs text-muted-foreground">
            Rows are 40px on touch screens. The second trigger has custom children (icon and dot).
            The rail scrolls, and the Inbox count becomes a dot on it.
          </p>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

function SkeletonDemo() {
  return (
    <Row>
      <Skeleton className="size-10 rounded-full" />
      <div className="grid gap-2">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-4 w-32" />
      </div>
    </Row>
  );
}

function SonnerDemo() {
  return (
    <Row>
      <Button variant="outline" onClick={() => toast("Event created")}>
        Default
      </Button>
      <Button variant="outline" onClick={() => toast.success("Saved")}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.error("Something went wrong")}>
        Error
      </Button>
    </Row>
  );
}

function SpinnerDemo() {
  return (
    <Row>
      <Spinner />
      <Spinner className="size-6" />
    </Row>
  );
}

function SwitchDemo() {
  return (
    <Row>
      <Switch id="switch-demo" defaultChecked />
      <Label htmlFor="switch-demo">Airplane mode</Label>
    </Row>
  );
}

function TableDemo() {
  const rows = [
    { invoice: "INV001", status: "Paid", amount: "$250.00" },
    { invoice: "INV002", status: "Pending", amount: "$150.00" },
    { invoice: "INV003", status: "Unpaid", amount: "$350.00" },
  ];
  return (
    <Table>
      <TableCaption>Recent invoices</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.invoice}>
            <TableCell className="font-medium">{row.invoice}</TableCell>
            <TableCell>{row.status}</TableCell>
            <TableCell className="text-right">{row.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function TextareaDemo() {
  return <Textarea className="max-w-sm" placeholder="Write a message…" />;
}

export const demos: ReadonlyArray<{ id: string; title: string; Demo: React.ComponentType }> = [
  { id: "accordion", title: "Accordion", Demo: AccordionDemo },
  { id: "alert-dialog", title: "Alert dialog", Demo: AlertDialogDemo },
  { id: "alert", title: "Alert", Demo: AlertDemo },
  { id: "aspect-ratio", title: "Aspect ratio", Demo: AspectRatioDemo },
  { id: "attachment", title: "Attachment", Demo: AttachmentDemo },
  { id: "avatar", title: "Avatar", Demo: AvatarDemo },
  { id: "badge", title: "Badge", Demo: BadgeDemo },
  { id: "brand-icon", title: "Brand icons (HarnessIcon, VendorIcon)", Demo: BrandIconsDemo },
  { id: "breadcrumb", title: "Breadcrumb", Demo: BreadcrumbDemo },
  { id: "bubble", title: "Bubble", Demo: BubbleDemo },
  { id: "button-group", title: "Button group", Demo: ButtonGroupDemo },
  { id: "button", title: "Button", Demo: ButtonDemo },
  { id: "calendar", title: "Calendar", Demo: CalendarDemo },
  { id: "card", title: "Card", Demo: CardDemo },
  { id: "carousel", title: "Carousel", Demo: CarouselDemo },
  { id: "chart", title: "Chart", Demo: ChartDemo },
  { id: "checkbox", title: "Checkbox", Demo: CheckboxDemo },
  { id: "code-block", title: "Code block", Demo: CodeBlockDemo },
  { id: "collapsible", title: "Collapsible", Demo: CollapsibleDemo },
  { id: "combobox", title: "Combobox", Demo: ComboboxDemo },
  { id: "command", title: "Command", Demo: CommandDemo },
  { id: "confirm-dialog", title: "Confirm dialog", Demo: ConfirmDialogDemo },
  { id: "context-menu", title: "Context menu", Demo: ContextMenuDemo },
  { id: "copy-value", title: "Copy value", Demo: CopyValueDemo },
  { id: "description-list", title: "Description list", Demo: DescriptionListDemo },
  { id: "dialog", title: "Dialog", Demo: DialogDemo },
  { id: "direction", title: "Direction", Demo: DirectionDemo },
  { id: "drawer", title: "Drawer", Demo: DrawerDemo },
  { id: "dropdown-menu", title: "Dropdown menu", Demo: DropdownMenuDemo },
  { id: "empty", title: "Empty", Demo: EmptyDemo },
  { id: "error-state", title: "Error state", Demo: ErrorStateDemo },
  { id: "extra-icons", title: "Extra icons (Eye, …)", Demo: ExtraIconsDemo },
  { id: "field", title: "Field", Demo: FieldDemo },
  { id: "file-button", title: "File button", Demo: FileButtonDemo },
  { id: "form-field", title: "Form field", Demo: FormFieldDemo },
  { id: "full-page-spinner", title: "Full-page spinner", Demo: FullPageSpinnerDemo },
  { id: "hover-card", title: "Hover card", Demo: HoverCardDemo },
  { id: "input-group", title: "Input group", Demo: InputGroupDemo },
  { id: "input-otp", title: "Input OTP", Demo: InputOtpDemo },
  { id: "input", title: "Input", Demo: InputDemo },
  { id: "item", title: "Item", Demo: ItemDemo },
  { id: "kbd", title: "Kbd", Demo: KbdDemo },
  { id: "label", title: "Label", Demo: LabelDemo },
  { id: "marker", title: "Marker", Demo: MarkerDemo },
  { id: "menubar", title: "Menubar", Demo: MenubarDemo },
  { id: "message-scroller", title: "Message scroller", Demo: MessageScrollerDemo },
  { id: "message", title: "Message", Demo: MessageDemo },
  { id: "model-picker", title: "Model picker", Demo: ModelPickerDemo },
  { id: "native-select", title: "Native select", Demo: NativeSelectDemo },
  { id: "navigation-menu", title: "Navigation menu", Demo: NavigationMenuDemo },
  { id: "page", title: "Page (EmptyState, QueryState)", Demo: PageDemo },
  { id: "pagination", title: "Pagination", Demo: PaginationDemo },
  { id: "popover", title: "Popover", Demo: PopoverDemo },
  { id: "profile-avatar", title: "Profile avatar", Demo: ProfileAvatarDemo },
  { id: "progress", title: "Progress", Demo: ProgressDemo },
  { id: "prompt-dialog", title: "Prompt dialog", Demo: PromptDialogDemo },
  { id: "questionnaire", title: "Questionnaire", Demo: QuestionnaireDemo },
  { id: "radio-group", title: "Radio group", Demo: RadioGroupDemo },
  { id: "range-pagination", title: "Range pagination", Demo: RangePaginationDemo },
  { id: "resizable", title: "Resizable", Demo: ResizableDemo },
  { id: "responsive-picker", title: "Responsive picker", Demo: ResponsivePickerDemo },
  { id: "scroll-area", title: "Scroll area", Demo: ScrollAreaDemo },
  { id: "search-field", title: "Search field", Demo: SearchFieldDemo },
  { id: "select", title: "Select", Demo: SelectDemo },
  { id: "separator", title: "Separator", Demo: SeparatorDemo },
  { id: "sheet", title: "Sheet", Demo: SheetDemo },
  { id: "sidebar", title: "Sidebar (and use-mobile)", Demo: SidebarDemo },
  { id: "skeleton", title: "Skeleton", Demo: SkeletonDemo },
  { id: "slider", title: "Slider", Demo: SliderDemo },
  { id: "sonner", title: "Sonner (toasts)", Demo: SonnerDemo },
  { id: "spinner", title: "Spinner", Demo: SpinnerDemo },
  { id: "status-glyph", title: "Status glyph", Demo: StatusGlyphDemo },
  { id: "strings", title: "Strings (StringsProvider)", Demo: StringsDemo },
  { id: "switch", title: "Switch", Demo: SwitchDemo },
  { id: "table", title: "Table", Demo: TableDemo },
  { id: "tabs", title: "Tabs", Demo: TabsDemo },
  { id: "textarea", title: "Textarea", Demo: TextareaDemo },
  { id: "toggle-group", title: "Toggle group", Demo: ToggleGroupDemo },
  { id: "toggle", title: "Toggle", Demo: ToggleDemo },
  { id: "tooltip", title: "Tooltip", Demo: TooltipDemo },
  { id: "trace", title: "Trace", Demo: TraceDemo },
  { id: "typing-indicator", title: "Typing indicator", Demo: TypingIndicatorDemo },
];
