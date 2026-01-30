"use client";

import * as React from "react";
import * as ResizablePrimitive from "react-resizable-panels";
import { cn } from "@/src/lib/utils";

// Basic exports
export const ResizablePanelGroup = ResizablePrimitive.PanelGroup;
export const ResizablePanel = ResizablePrimitive.Panel;

// Create a custom resize handle as a div
export const ResizableHandle = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { withHandle?: boolean }
>(({ className, withHandle = false, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "relative flex w-1 items-center justify-center bg-border hover:bg-accent cursor-col-resize transition-colors",
        className
      )}
      {...props}
    >
      {withHandle && (
        <div className="h-6 w-[3px] rounded-full bg-muted-foreground opacity-70" />
      )}
    </div>
  );
});

ResizableHandle.displayName = "ResizableHandle";
