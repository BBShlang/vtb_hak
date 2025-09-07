<template>
  <button
    :type="type"
    class="inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
    :class="{
      'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg transform hover:-translate-y-0.5':
        variant === 'primary',
      'bg-white border border-blue-600 text-indigo-600 hover:bg-blue-50 hover:shadow-md':
        variant === 'secondary',
      'bg-gray-100 text-gray-700 hover:bg-gray-200':
        variant === 'neutral',
      'opacity-60 cursor-not-allowed': disabled,
    }"
    :disabled="disabled"
    v-bind="$attrs"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    type?: 'button' | 'submit' | 'reset'
    variant?: 'primary' | 'secondary' | 'neutral'
    disabled?: boolean
  }>(),
  {
    type: 'button',
    variant: 'primary',
    disabled: false,
  }
)
</script>