"use client";

import { useEffect } from "react";
import { InstallPrompt } from "@/components/pwa/install-prompt";

export function PwaShell() {
  // Erase the account and work log data that older versions of the app stored on this device.
  useEffect(() => {
    indexedDB.deleteDatabase("worklog-offline");
    if ("caches" in window) void caches.delete("work-log-api");
  }, []);

  return <InstallPrompt />;
}
