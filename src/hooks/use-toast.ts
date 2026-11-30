import type { ReactNode } from "react";
import { toast as sonner } from "sonner";

/**
 * Thin adapter so older pages that call `toast({ title, description, variant })`
 * show through the single Sonner toaster mounted in App.tsx.
 */
type ToastOptions = {
  title?: ReactNode;
  description?: ReactNode;
  variant?: "default" | "destructive";
};

function toast({ title, description, variant }: ToastOptions) {
  const show = variant === "destructive" ? sonner.error : sonner.success;
  const id = show(title ?? description, title ? { description } : undefined);
  return { id, dismiss: () => sonner.dismiss(id) };
}

function useToast() {
  return { toast, dismiss: (id?: string | number) => sonner.dismiss(id) };
}

export { useToast, toast };
