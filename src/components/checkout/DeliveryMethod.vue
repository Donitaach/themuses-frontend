<script setup lang="ts">
defineProps<{
  modelValue: 'store' | 'delivery'
}>()

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="flex gap-4">

    <button
      @click="emit('update:modelValue', 'store')"
      class="
        flex-1
        h-20
        rounded-2xl
        border
        transition
      "
      :class="
        modelValue === 'store'
          ? 'bg-primary text-white border-primary'
          : 'bg-white border-secondary text-primary'
      "
    >
      Store Pickup
    </button>

    <button
      @click="emit('update:modelValue', 'delivery')"
      class="
        flex-1
        h-20
        rounded-2xl
        border
        transition
      "
      :class="
        modelValue === 'delivery'
          ? 'bg-primary text-white border-primary'
          : 'bg-white border-secondary text-primary'
      "
    >
      Delivery
    </button>

  </div>
</template>