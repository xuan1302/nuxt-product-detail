<template>
  <div class="fixed top-5 right-5 flex flex-col gap-3 z-50">
    <transition-group name="fancy-toast" tag="div">
      <div
        v-for="t in toasts"
        :key="t.id"
        class="flex items-center gap-3 rounded-lg p-4 shadow-lg pointer-events-auto transition-all duration-300 transform"
        :class="toastClass(t.type)"
      >
        <span class="flex-1 text-sm">{{ t.message }}</span>
        <button @click="removeToast(t.id)" class="text-white font-bold hover:text-gray-200">
          ✕
        </button>
      </div>
    </transition-group>
  </div>
</template>

<script setup lang="ts">
import { useFancyToast } from "@/composables/useFancyToast";

const { toasts, removeToast } = useFancyToast();

function toastClass(type: string) {
  switch (type) {
    case "success":
      return "bg-green-500 text-white";
    case "error":
      return "bg-red-500 text-white";
    case "info":
      return "bg-blue-500 text-white";
    case "warning":
      return "bg-yellow-400 text-black";
    default:
      return "bg-gray-500 text-white";
  }
}
</script>

<style>
.fancy-toast-enter-from {
  opacity: 0;
  transform: translateX(50px);
}
.fancy-toast-enter-active {
  transition: all 0.3s ease;
}
.fancy-toast-leave-to {
  opacity: 0;
  transform: translateX(50px);
}
.fancy-toast-leave-active {
  transition: all 0.3s ease;
}
</style>
