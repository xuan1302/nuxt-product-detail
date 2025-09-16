<template>
  <div
    class="flex h-11 w-[120px] items-center border border-black/16 bg-white px-2">
    <button
      class="flex h-full w-[26px] items-center justify-center hover:bg-gray-50"
      @click="decrement"
      :disabled="modelValue <= 1">
      <img src="/assets/icons/minus.svg" alt="-" class="h-6 w-4" />
    </button>

    <div class="flex h-full flex-1 items-center justify-center">
      <input
        :value="modelValue"
        @input="onInput"
        type="number"
        min="1"
        class="h-full w-full pl-2 text-center text-base leading-[1.25] text-[#231F20] focus:outline-none" />
    </div>

    <button
      class="flex h-full w-[26px] items-center justify-center hover:bg-gray-50"
      @click="increment">
      <img src="/assets/icons/plus.svg" alt="+" class="h-6 w-6" />
    </button>
  </div>
</template>

<script setup lang="ts">
const modelValue = defineModel<number>({ default: 1 });

function decrement() {
  if (modelValue.value > 1) modelValue.value--;
}
function increment() {
  modelValue.value++;
}
function onInput(e: Event) {
  const v = parseInt((e.target as HTMLInputElement).value, 10);
  modelValue.value = Number.isFinite(v) && v >= 1 ? v : 1;
}
</script>
