"use client";

import * as React from "react";
import { useToast } from "@/src/hooks/use-toast";
import { Toast } from "./toast";

export function Toaster() {
  const { toasts, dismiss } = useToast();

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          {...toast}
          action={
            toast.action || (
              <button
                className="text-xs opacity-70 hover:opacity-100"
                onClick={() => dismiss(toast.id)}
              >
                Close
              </button>
            )
          }
        />
      ))}
    </div>
  );
}
