import { useToast } from "../../hooks/use-toast"
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "./toast"

export function Toaster() {
  const { toasts } = useToast()

  return (
    <ToastProvider>
      {toasts.map(({ id, title, description, action, ...props }) => (
        <Toast
          key={id}
          {...props}
          className="bg-white border-2 border-brand-primary shadow-2xl rounded-xl px-6 py-4 mb-4 text-center font-bold text-lg text-brand-primary animate-in"
          style={{ minWidth: 320, maxWidth: 420 }}
        >
          <div className="grid gap-1">
            {title && <ToastTitle>{title}</ToastTitle>}
            {description && <ToastDescription>{description}</ToastDescription>}
          </div>
          {action}
          <ToastClose />
        </Toast>
      ))}
  <ToastViewport className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-auto pointer-events-none" />
    </ToastProvider>
  )
}
