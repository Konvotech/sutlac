import * as React from "react";
import { Moon01, Sun01 } from "@konvotech/sutlac-icons";
import { Button } from "@konvotech/sutlac/components/button";
import { Separator } from "@konvotech/sutlac/components/separator";
import { Toaster } from "@konvotech/sutlac/components/sonner";
import { TooltipProvider } from "@konvotech/sutlac/components/tooltip";
import { demos } from "./demos.js";

type Theme = "light" | "dark";

function initialTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function App() {
  const [theme, setTheme] = React.useState<Theme>(initialTheme);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <TooltipProvider>
      <div className="min-h-svh bg-background text-foreground">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b bg-background/90 px-6 py-3 backdrop-blur">
          <h1 className="font-heading text-base font-semibold">sutlac playground</h1>
          <span className="text-sm text-muted-foreground">{demos.length} components</span>
          <Button
            className="ml-auto"
            variant="outline"
            size="sm"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
          >
            {theme === "dark" ? (
              <Sun01 data-icon="inline-start" />
            ) : (
              <Moon01 data-icon="inline-start" />
            )}
            {theme === "dark" ? "Light" : "Dark"}
          </Button>
        </header>
        <div className="mx-auto flex max-w-6xl gap-8 px-6 py-8">
          <nav className="sticky top-20 hidden h-[calc(100svh-7rem)] w-48 shrink-0 overflow-y-auto md:block">
            <ul className="flex flex-col gap-0.5 text-sm">
              {demos.map((demo) => (
                <li key={demo.id}>
                  <a
                    className="block rounded-md px-2 py-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                    href={`#${demo.id}`}
                  >
                    {demo.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <main className="flex min-w-0 flex-1 flex-col gap-10">
            {demos.map((demo) => (
              <section key={demo.id} id={demo.id} className="scroll-mt-20" data-demo={demo.id}>
                <h2 className="mb-1 font-heading text-lg font-semibold">{demo.title}</h2>
                <p className="mb-3 font-mono text-xs text-muted-foreground">
                  @konvotech/sutlac/components/{demo.id}
                </p>
                <div className="rounded-xl border bg-card p-6 text-card-foreground">
                  <demo.Demo />
                </div>
                <Separator className="mt-10" />
              </section>
            ))}
          </main>
        </div>
      </div>
      <Toaster theme={theme} />
    </TooltipProvider>
  );
}
