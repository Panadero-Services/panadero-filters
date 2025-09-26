<!--
  FilterCard Component
  @version 1.0.0
  @date 23-Sep-2025
  @description Reusable filter card component for any entity
-->
<script setup>
defineProps({
  label: {
    type: String,
    required: true
  },
  count: {
    type: Number,
    required: true
  },
  isSelected: {
    type: Boolean,
    default: false
  },
  icon: {
    type: String,
    default: 'fas fa-cube'
  },
  darkModeClasses: {
    type: Object,
    default: () => ({})
  },
  scalingStyles: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['click'])

const handleClick = () => {
  emit('click')
}
</script>
<template>
  <div 
    @click="handleClick"
    :class="[
      'p-2 rounded-lg border cursor-pointer transition-all duration-200 hover:shadow-md flex items-center gap-2',
      isSelected 
        ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' 
        : 'border-gray-200 dark:border-gray-700 hover:border-indigo-300',
      darkModeClasses?.bgCard || 'bg-white dark:bg-gray-800'
    ]"
  >
    <div class="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0" 
         :class="isSelected ? 'bg-indigo-100 dark:bg-indigo-800' : 'bg-gray-100 dark:bg-gray-700'">
      <i :class="[icon, 'text-xs', isSelected ? 'text-indigo-600' : 'text-gray-500']"></i>
    </div>
    <div class="flex-1 min-w-0">
      <div :style="scalingStyles?.smallFontSize || { fontSize: '0.875rem' }" 
           :class="darkModeClasses?.text || 'text-gray-900 dark:text-white'" 
           class="font-medium truncate">
        {{ label }}
      </div>
      <div :style="scalingStyles?.smallFontSize || { fontSize: '0.75rem' }" 
           :class="darkModeClasses?.textSecondary || 'text-gray-500 dark:text-gray-400'" 
          >
        {{ count }} items
      </div>
    </div>
  </div>
</template>