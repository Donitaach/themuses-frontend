<script setup lang="ts">
defineProps<{
  label: string
  placeholder?: string
  modelValue: string
  type?: string
}>()

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="flex flex-col gap-2">
    <label class="font-raleway text-primary text-sm">
      {{ label }}
    </label>

    <input
      :type="type || 'text'"
      :placeholder="placeholder"
      :value="modelValue"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      class="
        h-14
        rounded-2xl
        border
        border-secondary
        px-4
        outline-none
        font-raleway
        text-primary
        focus:border-primary
        transition
      "
    />
  </div>
</template>