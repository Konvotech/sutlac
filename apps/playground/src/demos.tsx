import * as React from "react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  AlertTriangle,
  Bold01,
  FileAttach01,
  Folder,
  Home01,
  Inbox01,
  InformationCircleContained,
  Italics01,
  Mail01,
  Plus01,
  Search01,
  Settings,
  Star01,
  Trash01,
  Underline01,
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
import { Alert, AlertDescription, AlertTitle } from "@konvotech/sutlac/components/alert";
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
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@konvotech/sutlac/components/command";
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
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@konvotech/sutlac/components/empty";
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
import { Marker, MarkerContent, MarkerIcon } from "@konvotech/sutlac/components/marker";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@konvotech/sutlac/components/message-scroller";
import {
  Message,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@konvotech/sutlac/components/message";
import {
  ModelPicker,
  type ModelPickerCapability,
  type ModelPickerSelection,
} from "@konvotech/sutlac/components/model-picker";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@konvotech/sutlac/components/popover";
import { ProfileAvatar } from "@konvotech/sutlac/components/profile-avatar";
import { Progress, ProgressLabel, ProgressValue } from "@konvotech/sutlac/components/progress";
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
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@konvotech/sutlac/components/sheet";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@konvotech/sutlac/components/tabs";
import { Textarea } from "@konvotech/sutlac/components/textarea";
import { ToggleGroup, ToggleGroupItem } from "@konvotech/sutlac/components/toggle-group";
import { Toggle } from "@konvotech/sutlac/components/toggle";
import { Tooltip, TooltipContent, TooltipTrigger } from "@konvotech/sutlac/components/tooltip";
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
import { FormFieldDemo } from "./demos/form-field.js";
import { FullPageSpinnerDemo } from "./demos/full-page-spinner.js";
import { HoverCardDemo } from "./demos/hover-card.js";
import { InputOtpDemo } from "./demos/input-otp.js";
import { ItemDemo } from "./demos/item.js";
import { KbdDemo } from "./demos/kbd.js";
import { MenubarDemo } from "./demos/menubar.js";
import { NativeSelectDemo } from "./demos/native-select.js";
import { NavigationMenuDemo } from "./demos/navigation-menu.js";
import { PageDemo } from "./demos/page.js";
import { PaginationDemo } from "./demos/pagination.js";
import { QuestionnaireDemo } from "./demos/questionnaire.js";
import { RadioGroupDemo } from "./demos/radio-group.js";
import { ResizableDemo } from "./demos/resizable.js";
import { SliderDemo } from "./demos/slider.js";
import { TraceDemo } from "./demos/trace.js";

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

function AlertDemo() {
  return (
    <div className="grid gap-3">
      <Alert>
        <InformationCircleContained />
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>Tokens can be overridden after importing the theme.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTriangle />
        <AlertTitle>Build failed</AlertTitle>
        <AlertDescription>Check the logs for details.</AlertDescription>
      </Alert>
    </div>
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

function BadgeDemo() {
  return (
    <Row>
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
    </Row>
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
    </BubbleGroup>
  );
}

function ButtonDemo() {
  return (
    <div className="grid gap-3">
      <Row>
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="link">Link</Button>
      </Row>
      <Row>
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
        <Button size="icon" aria-label="Add">
          <Plus01 />
        </Button>
        <Button disabled>
          <Spinner />
          Saving
        </Button>
      </Row>
    </div>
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
  mobile: { label: "Mobile", color: "var(--chart-3)" },
} satisfies ChartConfig;

function ChartDemo() {
  return (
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

function CommandDemo() {
  return (
    <Command className="max-w-sm rounded-lg border">
      <CommandInput placeholder="Type a command or search…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>
            <Mail01 />
            Inbox
          </CommandItem>
          <CommandItem>
            <Folder />
            Projects
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem>
            <Settings />
            Preferences
            <CommandShortcut>⌘,</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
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
        <DropdownMenuCheckboxItem checked={showStatus} onCheckedChange={setShowStatus}>
          Show status bar
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function EmptyDemo() {
  return (
    <Empty className="border border-dashed">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Inbox01 />
        </EmptyMedia>
        <EmptyTitle>No messages</EmptyTitle>
        <EmptyDescription>New messages will show up here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Compose</Button>
      </EmptyContent>
    </Empty>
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

function MarkerDemo() {
  return (
    <div className="grid gap-3">
      <Marker>
        <MarkerIcon>
          <Star01 />
        </MarkerIcon>
        <MarkerContent>Pinned by the team</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>Today</MarkerContent>
      </Marker>
    </div>
  );
}

function MessageScrollerDemo() {
  return (
    <MessageScrollerProvider>
      <MessageScroller className="h-64 rounded-lg border">
        <MessageScrollerViewport>
          <MessageScrollerContent className="gap-3 p-4">
            {Array.from({ length: 20 }, (_, index) => (
              <MessageScrollerItem key={index}>
                <Bubble variant={index % 2 ? "secondary" : "default"}>
                  <BubbleContent>Message {index + 1}</BubbleContent>
                </Bubble>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton direction="end" aria-label="Scroll to latest" />
      </MessageScroller>
    </MessageScrollerProvider>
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

const pickerModels = [
  { id: "fast-1", displayName: "Fast" },
  { id: "smart-2", displayName: "Smart" },
  { id: "fixed-3", displayName: "Fixed" },
];
const pickerCapabilities: ModelPickerCapability[] = [
  { modelId: "fast-1", reasoning: { mode: "none" } },
  {
    modelId: "smart-2",
    reasoning: { mode: "selectable", levels: ["low", "medium", "high"], defaultLevel: "medium" },
  },
  { modelId: "fixed-3", reasoning: { mode: "fixed" } },
];

function ModelPickerDemo() {
  const [selection, setSelection] = React.useState<ModelPickerSelection>({
    modelId: "smart-2",
    reasoningLevel: "medium",
  });
  return (
    <Row>
      <ModelPicker
        models={pickerModels}
        capabilities={pickerCapabilities}
        value={selection.modelId}
        defaultValue="fast-1"
        {...(selection.reasoningLevel ? { reasoningLevel: selection.reasoningLevel } : {})}
        onSelectionChange={async (next) => {
          await new Promise((resolve) => setTimeout(resolve, 400));
          setSelection(next);
        }}
      />
      <span className="text-sm text-muted-foreground">
        {selection.modelId}
        {selection.reasoningLevel ? ` · ${selection.reasoningLevel}` : ""}
      </span>
    </Row>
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

function ProfileAvatarDemo() {
  return (
    <Row>
      <ProfileAvatar label="Ada Lovelace" size={40} />
      <ProfileAvatar label="Grace Hopper" size={32} />
      <ProfileAvatar size={24} />
    </Row>
  );
}

function ProgressDemo() {
  const [value, setValue] = React.useState(35);
  return (
    <div className="grid max-w-sm gap-3">
      <Progress value={value}>
        <ProgressLabel>Upload</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Button
        size="sm"
        variant="outline"
        className="w-fit"
        onClick={() => setValue((v) => (v + 20) % 120)}
      >
        Advance
      </Button>
    </div>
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

function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Open sheet</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Settings</SheetTitle>
          <SheetDescription>Adjust your workspace preferences.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
}

function SidebarDemo() {
  const isMobile = useIsMobile();
  return (
    <div className="h-80 overflow-hidden rounded-lg border [transform:translateZ(0)]">
      <SidebarProvider className="min-h-full">
        <Sidebar collapsible="icon" className="absolute h-full">
          <SidebarHeader className="px-3 py-2 text-sm font-semibold">Workspace</SidebarHeader>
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
                    <SidebarMenuButton tooltip="Inbox">
                      <Inbox01 />
                      <span>Inbox</span>
                    </SidebarMenuButton>
                    <SidebarMenuBadge>4</SidebarMenuBadge>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Trash">
                      <Trash01 />
                      <span>Trash</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="p-3">
          <Row>
            <SidebarTrigger />
            <span className="text-sm text-muted-foreground">useIsMobile(): {String(isMobile)}</span>
          </Row>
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

function TabsDemo() {
  return (
    <Tabs defaultValue="account" className="max-w-sm">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account" className="text-sm">
        Manage your account.
      </TabsContent>
      <TabsContent value="password" className="text-sm">
        Change your password.
      </TabsContent>
    </Tabs>
  );
}

function TextareaDemo() {
  return <Textarea className="max-w-sm" placeholder="Write a message…" />;
}

function ToggleGroupDemo() {
  return (
    <ToggleGroup multiple variant="outline">
      <ToggleGroupItem value="bold" aria-label="Bold">
        <Bold01 />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <Italics01 />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <Underline01 />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

function ToggleDemo() {
  return (
    <Toggle aria-label="Star" variant="outline">
      <Star01 />
      Star
    </Toggle>
  );
}

function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>Hover me</TooltipTrigger>
      <TooltipContent>Tooltips use Base UI.</TooltipContent>
    </Tooltip>
  );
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
  { id: "dialog", title: "Dialog", Demo: DialogDemo },
  { id: "direction", title: "Direction", Demo: DirectionDemo },
  { id: "drawer", title: "Drawer", Demo: DrawerDemo },
  { id: "dropdown-menu", title: "Dropdown menu", Demo: DropdownMenuDemo },
  { id: "empty", title: "Empty", Demo: EmptyDemo },
  { id: "error-state", title: "Error state", Demo: ErrorStateDemo },
  { id: "field", title: "Field", Demo: FieldDemo },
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
  { id: "questionnaire", title: "Questionnaire", Demo: QuestionnaireDemo },
  { id: "radio-group", title: "Radio group", Demo: RadioGroupDemo },
  { id: "resizable", title: "Resizable", Demo: ResizableDemo },
  { id: "scroll-area", title: "Scroll area", Demo: ScrollAreaDemo },
  { id: "select", title: "Select", Demo: SelectDemo },
  { id: "separator", title: "Separator", Demo: SeparatorDemo },
  { id: "sheet", title: "Sheet", Demo: SheetDemo },
  { id: "sidebar", title: "Sidebar (and use-mobile)", Demo: SidebarDemo },
  { id: "skeleton", title: "Skeleton", Demo: SkeletonDemo },
  { id: "slider", title: "Slider", Demo: SliderDemo },
  { id: "sonner", title: "Sonner (toasts)", Demo: SonnerDemo },
  { id: "spinner", title: "Spinner", Demo: SpinnerDemo },
  { id: "switch", title: "Switch", Demo: SwitchDemo },
  { id: "table", title: "Table", Demo: TableDemo },
  { id: "tabs", title: "Tabs", Demo: TabsDemo },
  { id: "textarea", title: "Textarea", Demo: TextareaDemo },
  { id: "toggle-group", title: "Toggle group", Demo: ToggleGroupDemo },
  { id: "toggle", title: "Toggle", Demo: ToggleDemo },
  { id: "tooltip", title: "Tooltip", Demo: TooltipDemo },
  { id: "trace", title: "Trace", Demo: TraceDemo },
];
