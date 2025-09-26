<!--
  FilterContainer Component
  @version 1.0.0
  @date 23-Sep-2025
  @description Container component that automatically renders filter sections based on configuration
-->
<script setup>
import FilterSection from './FilterSection.vue'

const props = defineProps({
  filterConfigs: {
    type: Array,
    required: true
  },
  allFilterItems: {
    type: Object,
    required: true
  },
  filterStates: {
    type: Object,
    required: true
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

const emit = defineEmits(['select'])

const selectFilter = (filterKey, value) => {
  emit('select', filterKey, value)
}
</script>
<template>
  <div class="filter-container">
    <FilterSection
      v-for="filterConfig in filterConfigs"
      :key="filterConfig.key"
      :title="filterConfig.title || `Filter by ${filterConfig.label}`"
      :items="allFilterItems[filterConfig.key] || []"
      :selected-value="filterStates[filterConfig.key]"
      :grid-class="filterConfig.gridClass || 'grid grid-cols-6 gap-3'"
      :dark-mode-classes="darkModeClasses"
      :scaling-styles="scalingStyles"
      @select="(value) => selectFilter(filterConfig.key, value)"
    />
  </div>
</template>
