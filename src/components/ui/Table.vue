<template>
  <div class="overflow-x-auto rounded-2xl shadow-sm border border-gray-200 bg-white">
    <table class="min-w-full divide-y divide-gray-200">
      <thead class="bg-gradient-to-r from-blue-50 to-indigo-50">
        <tr>
          <slot name="head" />
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-100">
        <slot />
      </tbody>
    </table>
  </div>
</template>

<style scoped>
thead th {
  @apply px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider;
}
tbody td {
  @apply px-4 py-3 text-sm text-gray-700;
}
</style>