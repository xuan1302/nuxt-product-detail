<template>
  <div class="w-full">
    <div
      class="relative h-[588px] w-full xl:w-[588px] overflow-hidden border border-black/10 bg-white"
    >
      <img
        :src="images[currentIndex] || ''"
        :alt="`Product image ${currentIndex + 1}`"
        class="h-full w-full object-contain"
      />
      <div class="absolute bottom-3 right-3 flex items-center gap-1">
        <button
          class="flex h-10 w-10 items-center justify-center rounded-full bg-[#EFF2F6]"
          @click="prev"
          aria-label="Previous image"
        >
          <img src="/assets/icons/arrow-left.svg" alt="prev" class="h-6 w-6" />
        </button>
        <button
          class="flex h-10 w-10 items-center justify-center rounded-full bg-[#EFF2F6]"
          @click="next"
          aria-label="Next image"
        >
          <img src="/assets/icons/arrow-right.svg" alt="next" class="h-6 w-6" />
        </button>
      </div>
    </div>

    <div class="mt-3 flex gap-3">
      <button
        v-for="(img, idx) in images"
        :key="img"
        @click="currentIndex = idx"
        class="relative h-[138px] w-[138px] shrink-0 overflow-hidden border transition-all duration-200"
        :class="idx === currentIndex ? 'border-black/70' : 'border-black/10'"
      >
        <img :src="img" class="h-full w-full object-cover" :alt="`Thumbnail ${idx + 1}`" />
        <span
          v-if="idx === currentIndex"
          class="absolute inset-0 border-2 border-black/70"
        ></span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps<{ images: string[] }>();
const currentIndex = ref(0);
watch(
  () => props.images,
  (newImages) => {
    if (!newImages || newImages.length === 0) currentIndex.value = 0;
    else if (currentIndex.value >= newImages.length) currentIndex.value = 0;
  }
);
function prev() {
  const len = props.images?.length || 0;
  if (len === 0) return;
  currentIndex.value = (currentIndex.value - 1 + len) % len;
}

function next() {
  const len = props.images?.length || 0;
  if (len === 0) return;
  currentIndex.value = (currentIndex.value + 1) % len;
}
</script>
