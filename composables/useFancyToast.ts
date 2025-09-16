import { ref } from "vue";

type FancyToastType = "success" | "error" | "info" | "warning";

interface FancyToast {
  id: number;
  message: string;
  type: FancyToastType;
  duration: number;
}

const toasts = ref<FancyToast[]>([]);
let idCounter = 1;

export function useFancyToast() {
  function addToast(
    message: string,
    type: FancyToastType = "info",
    duration = 3000
  ) {
    const id = idCounter++;
    const toast: FancyToast = { id, message, type, duration };
    toasts.value = [...toasts.value, toast];

    if (duration > 0) {
      setTimeout(() => removeToast(id), duration);
    }
  }
  function removeToast(id: number) {
    toasts.value = toasts.value.filter((t) => t.id !== id);
  }
  return { toasts, addToast, removeToast };
}
