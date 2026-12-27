interface ToastProps {
  message: string;
  visible: boolean;
}

/** Sits just above its nearest positioned ancestor, so it never covers that element's controls. */
export function Toast({ message, visible }: ToastProps) {
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-toast-in absolute inset-x-4 bottom-full mx-auto mb-3 w-fit rounded-full bg-zinc-700 px-5 py-2.5 text-sm font-medium text-white shadow-lg"
    >
      {message}
    </div>
  );
}
