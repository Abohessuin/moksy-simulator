import { useState } from "react";
import { DevtoolsView } from "./components/DevtoolsView.js";

/**
 * Opens the dashboard through the application's local Moksy proxy.
 *
 * @returns The floating Moksy launcher and, when open, its dashboard overlay.
 */
export function MoksyDevtools() {
  const [open, setOpen] = useState(false);

  return (
    <DevtoolsView
      open={open}
      dashboardUrl="/_moksy?embedded=true"
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
    />
  );
}
