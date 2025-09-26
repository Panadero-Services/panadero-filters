// panadero-filters v1.0.0
// Generic, cascading filter system for any entity

// Components
export { default as FilterCard } from './components/FilterCard.vue'
export { default as FilterSection } from './components/FilterSection.vue'
export { default as FilterContainer } from './components/FilterContainer.vue'

// Composables
export { useCascadingFilters } from './composables/useCascadingFilters.js'
export { useGenericFilters } from './composables/useGenericFilters.js'

// Utilities
export {
  createFilterConfig,
  createDependency,
  createLinearDependencies,
  createTreeDependencies,
  iconMappings,
  getFilterIcon,
  commonFilterConfigs,
  commonDependencies
} from './utils/filterHelpers.js'

// Re-export everything from sub-modules for convenience
export * from './components/index.js'
export * from './composables/index.js'
export * from './utils/index.js'
