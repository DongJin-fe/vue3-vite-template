<script setup lang="ts">
import { useTitle, useColorMode } from '@vueuse/core'
import { useI18n } from 'vue-i18n'
import BaseLayout from '@/components/layout/BaseLayout.vue'
import { useMainStore } from '@/stores/main.ts'

const { setTheme } = useMainStore()
const { t } = useI18n()
const theme = useColorMode()
setTheme(theme.value)
useTitle(t('Common.템플릿'))
</script>

<template>
  <BaseLayout class="bg-white dark:bg-dark" />
</template>

<style scoped></style>
