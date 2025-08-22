<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useMainStore } from '@/stores/main.ts'
import GLoadingSpinner from '@/components/atoms/GLoadingSpinner.vue'

const mainStore = useMainStore()
const { isLoadingSpinner } = storeToRefs(mainStore)

</script>

<template>
  <div class="flex flex-col items-center h-screen w-full">
    <router-view></router-view>

    <g-loading-spinner v-if="isLoadingSpinner" />

  </div>
</template>

<style scoped></style>
