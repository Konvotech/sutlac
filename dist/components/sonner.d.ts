import { toast, type ToasterProps } from "sonner";
/**
 * The app-wide toast outlet.
 *
 * Unlike the shadcn default, this does not read the theme from `next-themes`: pass `theme`
 * ("light", "dark" or "system", the default) from whatever theme state the app keeps. With
 * next-themes that is `<Toaster theme={useTheme().theme as ToasterProps["theme"]} />`.
 */
declare const Toaster: ({ theme, ...props }: ToasterProps) => import("react").JSX.Element;
export { toast, Toaster, type ToasterProps };
