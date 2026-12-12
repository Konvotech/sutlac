import { Tabs, TabsContent, TabsList, TabsTrigger } from "@konvotech/sutlac/components/tabs";

const files = [
  "Conversation",
  "Changes",
  "Checks",
  "Terminal",
  "Preview",
  "Logs",
  "Artifacts",
  "Settings",
];

export function TabsDemo() {
  return (
    <div className="grid grid-cols-1 gap-8">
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

      {/* Vertical: ↑ and ↓ move between the sections. The tabs inside a panel stay horizontal. */}
      <Tabs orientation="vertical" defaultValue="connect" className="max-w-lg gap-4">
        <TabsList variant="line" aria-label="Settings" className="w-32 items-stretch">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="connect">Connect</TabsTrigger>
          <TabsTrigger value="tokens">Tokens</TabsTrigger>
        </TabsList>
        <TabsContent value="general">General settings.</TabsContent>
        <TabsContent value="connect">
          <Tabs defaultValue="github">
            <TabsList aria-label="Connect">
              <TabsTrigger value="github">GitHub</TabsTrigger>
              <TabsTrigger value="slack">Slack</TabsTrigger>
            </TabsList>
            <TabsContent value="github">Horizontal tabs inside a vertical tab's panel.</TabsContent>
            <TabsContent value="slack">Connect a Slack workspace.</TabsContent>
          </Tabs>
        </TabsContent>
        <TabsContent value="tokens">API tokens.</TabsContent>
      </Tabs>

      {/* Scrollable line tabs: they scroll sideways and the underline is not clipped. */}
      <Tabs defaultValue="Conversation" className="max-w-xs">
        <TabsList variant="line" scrollable aria-label="Panels">
          {files.map((file) => (
            <TabsTrigger key={file} value={file}>
              {file}
            </TabsTrigger>
          ))}
        </TabsList>
        {files.map((file) => (
          <TabsContent key={file} value={file}>
            {file} panel (the list scrolls sideways).
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
