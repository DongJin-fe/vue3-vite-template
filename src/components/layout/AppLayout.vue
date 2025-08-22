<script setup lang="ts">
import { storeToRefs } from 'pinia'
import AppHeader from '@/components/organisms/app/AppHeader.vue'
import GLoadingSpinner from '@/components/atoms/GLoadingSpinner.vue'
import { useMainStore } from '@/stores/main.ts'

const mainStore = useMainStore()
const { isLoadingSpinner } = storeToRefs(mainStore)



</script>

<template>
  <div class="flex flex-col h-screen overflow-hidden w-full">
    <!-- 헤더 영역 -->
    <app-header/>

    <!-- 콘텐츠 영역 -->
    <main
        class="focus:outline-none bg-gray-100 dark:bg-dark-secondary h-full overflow-y-auto text-gray-900"
    >
      <router-view v-slot="{ Component }">
          <component
              :is="Component"
              class="flex flex-col p-2 space-y-3 h-full"
          />
      </router-view>
    </main>

    <g-loading-spinner v-if="isLoadingSpinner" />
  </div>
</template>

<style scoped></style>
