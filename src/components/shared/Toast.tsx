interface ToastProps {
  message: string;
  visible: boolean;
}

/** Centred over its nearest positioned ancestor, on one line. Place it where it covers no controls. */
export function Toast({ message, visible }: ToastProps) {
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-toast-in absolute inset-x-4 inset-y-0 m-auto h-fit w-fit max-w-[calc(100%-2rem)] truncate rounded-full bg-zinc-700 px-5 py-2.5 text-sm font-medium text-white shadow-lg"
    >
      {message}
    </div>
  );
}
