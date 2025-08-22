<script setup lang="ts">
</script>
<template>
  <Teleport to="body">
    <div class="spinner-overlay"></div>
    <div class="spinner-container w-screen h-screen">
      <div class="spinner" />
    </div>
  </Teleport>
</template>

<style>
@reference "@/style.css";

.spinner-overlay {
  z-index: 9999;
  background-color: transparent;
  opacity: 0.62;
  @apply flex justify-center items-center fixed inset-0;
}

.spinner-container {
  z-index: 10000;
  @apply flex justify-center items-center fixed inset-0;
  pointer-events: none;
}

.spinner {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  @apply border-8 border-primary border-b-8 border-b-[#e0e0e0];
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
