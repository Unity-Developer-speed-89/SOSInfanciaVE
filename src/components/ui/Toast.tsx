"use client";

import { useEffect } from "react";
import { CheckCircle2, Info, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastType = "success" | "error" | "info";

interface ToastProps {
  message: string;
  type?: ToastType;
  onDismiss: () => void;
}

const CONFIG = {
  success: { Icon: CheckCircle2, color: "text-green-hope" },
  error: { Icon: XCircle, color: "text-red-alert" },
  info: { Icon: Info, color: "text-blue-mid" },
};

export function Toast({ message, type = "info", onDismiss }: ToastProps) {
  useEffect(() => {
    const t = setTimeout(onDismiss, 3000);
    return () => clearTimeout(t);
  }, [onDismiss]);

  const { Icon, color } = CONFIG[type];

  return (
    <div
      role="status"
      aria-live="polite"
      className="toast flex items-center gap-2"
    >
      <Icon className={cn("h-5 w-5", color)} aria-hidden />
      <span>{message}</span>
    </div>
  );
}
