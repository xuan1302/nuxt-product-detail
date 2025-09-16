<template>
  <div class="space-y-[-1px]">
    <div
      v-for="ot in optionTypes"
      :key="ot.optionTypeId"
      class="flex items-center justify-between border border-black/10 cursor-pointer bg-white p-4"
      @click="openModal(ot)">
      <div class="flex items-center gap-4">
        <div
          class="text-base font-semibold leading-[1.5] text-[#231F20] w-[148px]">
          {{ ot.displayName }}
        </div>
        <div class="text-base leading-[1.5] text-[#231F20] flex-1">
          {{ selectedMap.get(ot.optionTypeId)?.displayName }}
        </div>
      </div>
    </div>
    <transition name="fade-slide" appear>
      <OptionModal
        v-if="active"
        v-model="workingSelection"
        :open="active !== null"
        :option-type="active!"
        @confirm="confirm"
        @cancel="cancel" />
      </transition>
    </div>
</template>

<script setup lang="ts">
import type { ProductOption, ProductOptionType } from "~/models/product";

const props = defineProps<{ optionTypes: ProductOptionType[] }>();
const selected = defineModel<Map<number, ProductOption>>({ required: true });

const active = ref<ProductOptionType | null>(null);
const workingSelection = ref<ProductOption | null>(null);

const selectedMap = computed(() => selected.value);

function openModal(ot: ProductOptionType) {
  active.value = ot;
  workingSelection.value = selected.value.get(ot.optionTypeId) ?? null;
}

function confirm(newVal: ProductOption) {
  if (!active.value) return;
  const map = new Map(selected.value);
  map.set(active.value.optionTypeId, newVal);
  selected.value = map;
  active.value = null;
}

function cancel() {
  active.value = null;
}
</script>
