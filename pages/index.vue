<template>
  <div class="min-h-screen bg-white">
    <div class="mx-auto max-w-[1440px] p-10 md:p-20 xl:p-[120px]">
      <div class="flex flex-col xl:flex-row justify-between gap-8">
        <div class="w-full xl:w-[588px]">
          <ImagesGallery v-model="imageIndex" :images="images" />
        </div>
        <div class="w-full xl:w-[510px] space-y-8">
          <div class="space-y-6">
            <h1 class="text-[48px] font-normal leading-[1.2] text-[#231F20]">
              {{ product?.name }}
            </h1>
            <p class="text-base leading-[1.5] text-[#231F20]">
              {{ product?.description }}
            </p>
          </div>
          <div class="space-y-6">
            <div class="flex items-center gap-4">
              <h2 class="text-xl font-normal uppercase tracking-[0.08em] text-[#231F20]">
                Choose Options
              </h2>
              <div class="h-px flex-1 bg-[#231F20]"></div>
            </div>
            <OptionProduct v-model="selectedMap" :option-types="optionTypes" />
          </div>
          <div class="space-y-6">
            <div class="text-[28px] font-semibold leading-[1.25] text-[#231F20]">
              {{ formatPrice(productPrice) }}
            </div>

            <div class="flex items-end gap-8">
              <div class="space-y-2">
                <div class="text-sm leading-[1.5] text-[#231F20]">Quantity</div>
                <QuantityProduct v-model="quantity" />
              </div>

              <button
                class="flex h-11 flex-1 items-center justify-center gap-3 rounded-none bg-[#231F20] px-6 py-[10px] text-sm font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-black/90"
                @click="addToCart"
              >
                <img src="/assets/icons/basket-add.svg" alt="" class="h-6 w-6" />
                Add to cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import ImagesGallery from "@/components/ImagesGallery.vue";
import OptionProduct from "@/components/OptionProduct.vue";
import QuantityProduct from "@/components/QuantityProduct.vue";
import type {
  ProductOption,
  ProductOptionType,
  ProductPayload,
  ProductInfo,
} from "~/models/product";
import { formatPrice } from "~/helpers/price";
import { useFancyToast } from "~/composables/useFancyToast";
import { ref, computed, watchEffect } from "vue";
const { data } = await useFetch<ProductPayload>(() => `/api/product/getProductDetail`);

const product = computed<ProductInfo | null>(() => data.value?.product ?? null);
const optionTypes = computed<ProductOptionType[]>(() => data.value?.optionTypes ?? []);

const images = [
  "/assets/images/product-main.png",
  "/assets/images/thumbnail-product-2.png",
  "/assets/images/thumbnail-product-3.png",
  "/assets/images/thumbnail-product-4.png",
];

const imageIndex = ref(0);
const selectedMap = ref<Map<number, ProductOption>>(new Map());
watchEffect(() => {
  const map = new Map<number, ProductOption>();
  for (const ot of optionTypes.value) {
    if (ot.options.length) map.set(ot.optionTypeId, ot.options[0]);
  }
  selectedMap.value = map;
});

const quantity = ref(1);

const productPrice = computed(() =>
  Array.from(selectedMap.value.values()).reduce((sum, opt) => sum + opt.price, 0) * quantity.value
);
const { addToast } = useFancyToast();
function addToCart() {
  addToast("Đã thêm vào giỏ hàng!", "success", 2500);
}
</script>

<style scoped></style>
