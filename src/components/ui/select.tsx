"use client";

import * as SelectPrimitive from "@radix-ui/react-select";
import { cn } from "@/src/lib/utils";

const Select = SelectPrimitive.Root;
const SelectTrigger = ({ className, ...props }: SelectPrimitive.SelectTriggerProps) => (
  <SelectPrimitive.Trigger
    className={cn(
      "border px-3 py-2 rounded-md flex justify-between items-center",
      className
    )}
    {...props}
  />
);

const SelectContent = ({
  className,
  ...props
}: SelectPrimitive.SelectContentProps) => (
  <SelectPrimitive.Content
    className={cn("bg-white shadow-md rounded-md p-2", className)}
    {...props}
  />
);

const SelectItem = ({
  className,
  ...props
}: SelectPrimitive.SelectItemProps) => (
  <SelectPrimitive.Item
    className={cn("px-3 py-2 cursor-pointer hover:bg-muted rounded-md", className)}
    {...props}
  />
);

const SelectValue = SelectPrimitive.Value;

export { Select, SelectTrigger, SelectContent, SelectItem, SelectValue };
