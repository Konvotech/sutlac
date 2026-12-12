import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from "../lib/utils.js";
import { Loader01 as Spin } from "@konvotech/sutlac-icons";
function Spinner({ className, ...props }) {
    return (_jsx(Spin, { "data-slot": "spinner", role: "status", "aria-label": "Loading", className: cn("size-4 animate-spin motion-reduce:animate-none", className), ...props }));
}
export { Spinner };
