<template>
  <Teleport to="body">
    <transition name="drawer" appear>
      <div v-if="open" class="fixed inset-0 z-50 flex">
        <div
          class="absolute inset-0 bg-black/25"
          @click="onCancel"
        ></div>
        <div
          class="relative ml-auto h-full w-[512px] bg-white shadow-lg"
        >
          <div class="flex h-[88px] items-center justify-between border-b border-black/10 px-8">
            <h3 class="text-xl font-normal uppercase tracking-[0.08em] text-[#231F20]">
              {{ optionType.displayName }}
            </h3>
            <button class="flex h-6 w-6 items-center justify-center" @click="onCancel">
              <svg class="h-3 w-3" viewBox="0 0 12 12" fill="none">
                <path d="M1 1L11 11M11 1L1 11" stroke="#231F20" stroke-width="1" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
          <div class="space-y-4 p-8">
            <div v-for="(opt, index) in optionType.options" :key="opt.uid" class="group relative">
              <div v-if="index > 0" class="mb-4 h-px bg-black/10"></div>

              <label class="flex cursor-pointer items-center justify-between py-4">
                <div class="flex-1">
                  <div class="text-sm font-semibold leading-[1.5] text-[#231F20]">
                    {{ opt.displayName }}
                  </div>
                </div>
                <div class="relative">
                  <input
                    type="radio"
                    class="sr-only"
                    name="option"
                    :checked="opt.uid === modelValue?.uid"
                    @change="select(opt)"
                  />
                  <div
                    class="h-5 w-5 rounded-full border border-[#DBDBDB] flex items-center justify-center"
                    :class="opt.uid === modelValue?.uid ? 'bg-[#231F20] border-transparent' : 'bg-white'"
                  >
                    <img
                      v-if="opt.uid === modelValue?.uid"
                      src="/assets/icons/check.svg"
                      alt="selected"
                      class="w-[10px] h-[10px]"
                    />
                  </div>
                </div>
              </label>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<script setup lang="ts">
import type { ProductOption, ProductOptionType } from "~/models/product";

const props = defineProps<{ open: boolean; optionType: ProductOptionType }>();
const emit = defineEmits<{
  (e: "confirm", value: ProductOption): void;
  (e: "cancel"): void;
}>();
const modelValue = defineModel<ProductOption | null>();

function select(opt: ProductOption) {
  modelValue.value = opt;
  emit("confirm", opt);
}
function onCancel() {
  emit("cancel");
}
</script>

<style scoped>
.drawer-enter-from {
  opacity: 0;
}
.drawer-enter-active {
  transition: all 0.3s ease;
}
.drawer-leave-to {
  opacity: 0;
}
.drawer-leave-active {
  transition: all 0.3s ease;
}

.drawer-enter-from > div:last-child {
  transform: translateX(100%);
}
.drawer-enter-to > div:last-child {
  transform: translateX(0);
}
.drawer-leave-from > div:last-child {
  transform: translateX(0);
}
.drawer-leave-to > div:last-child {
  transform: translateX(100%);
}
.drawer-enter-active > div:last-child,
.drawer-leave-active > div:last-child {
  transition: transform 0.3s ease;
}
</style>
