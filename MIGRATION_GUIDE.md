# Migration Guide: panadero-filters Package

## Overview

This guide helps you migrate from the old filter system to the new `panadero-filters` package.

## What Changed

### Before (Old System)
- Filter components were embedded in `panadero-erp-inventory`
- Hardcoded dependencies on `useCommonSnippets`
- Product-specific filter logic
- No reusability across packages

### After (New System)
- Dedicated `panadero-filters` package
- Generic, configurable filter system
- No hardcoded dependencies
- Reusable across all packages

## Migration Steps

### 1. Update Imports

**Old:**
```javascript
import FilterSection from './ui/FilterSection.vue'
import { useProductCascadingFilters } from '../composables/useProductCascadingFilters.js'
```

**New:**
```javascript
import { FilterSection } from '../../../panadero-filters/index.js'
import { useProductCascadingFilters } from '../composables/useProductCascadingFilters.js'
```

### 2. Update Component Props

**Old:**
```vue
<FilterSection
  title="Filter by Status"
  :items="statusItems"
  :selected-value="selectedStatus"
  @select="selectStatus"
/>
```

**New:**
```vue
<FilterSection
  title="Filter by Status"
  :items="statusItems"
  :selected-value="selectedStatus"
  :dark-mode-classes="darkModeClasses"
  :scaling-styles="scalingStyles"
  @select="selectStatus"
/>
```

### 3. Update Package Dependencies

Add to your `package.json`:
```json
{
  "peerDependencies": {
    "panadero-filters": "*"
  }
}
```

## New Features Available

### 1. FilterContainer
Automatically renders all filters based on configuration:

```vue
<FilterContainer
  :filter-configs="filterConfigs"
  :all-filter-items="allFilterItems"
  :filter-states="filterStates"
  @select="handleFilterSelect"
/>
```

### 2. Utility Functions
Pre-built helper functions:

```javascript
import { 
  createFilterConfig,
  createLinearDependencies,
  commonFilterConfigs,
  commonDependencies
} from 'panadero-filters'

// Create filter config with defaults
const config = createFilterConfig({
  key: 'status',
  field: 'status',
  label: 'Status',
  pluralLabel: 'Statuses'
})

// Create linear dependencies
const deps = createLinearDependencies(['category', 'subcategory', 'brand'])
```

### 3. Common Configurations
Pre-built configurations for common entities:

```javascript
import { commonFilterConfigs, commonDependencies } from 'panadero-filters'

// Use pre-built product filters
const productConfigs = commonFilterConfigs.product
const productDeps = commonDependencies.product
```

## Examples

### Basic Filters
```vue
<template>
  <FilterSection
    title="Filter by Status"
    :items="statusItems"
    :selected-value="selectedStatus"
    :dark-mode-classes="darkModeClasses"
    :scaling-styles="scalingStyles"
    @select="selectStatus"
  />
</template>

<script setup>
import { FilterSection, useGenericFilters } from 'panadero-filters'

const filterConfigs = [
  {
    key: 'status',
    field: 'status',
    label: 'Status',
    pluralLabel: 'Statuses',
    searchable: true,
    getValue: (item) => item.status,
    getIcon: (status) => getStatusIcon(status)
  }
]

const {
  filterStates,
  allFilterItems,
  filteredData,
  selectFilter
} = useGenericFilters(data, filterConfigs)
</script>
```

### Cascading Filters
```vue
<template>
  <FilterContainer
    :filter-configs="filterConfigs"
    :all-filter-items="allFilterItems"
    :filter-states="filterStates"
    :dark-mode-classes="darkModeClasses"
    :scaling-styles="scalingStyles"
    @select="handleFilterSelect"
  />
</template>

<script setup>
import { FilterContainer, useCascadingFilters, createLinearDependencies } from 'panadero-filters'

const filterConfigs = [
  {
    key: 'category',
    field: 'category',
    label: 'Category',
    pluralLabel: 'Categories',
    getValue: (item) => item.category,
    getIcon: (category) => getCategoryIcon(category)
  },
  {
    key: 'subcategory',
    field: 'subcategory',
    label: 'Subcategory',
    pluralLabel: 'Subcategories',
    getValue: (item) => item.subcategory,
    getIcon: () => 'fas fa-tag'
  }
]

const dependencies = createLinearDependencies(['category', 'subcategory'])

const {
  filterStates,
  allFilterItems,
  filteredData,
  selectFilter
} = useCascadingFilters(data, filterConfigs, dependencies)
</script>
```

## Breaking Changes

### 1. Component Props
- `FilterSection` now requires `darkModeClasses` and `scalingStyles` props
- `FilterCard` now requires `darkModeClasses` and `scalingStyles` props

### 2. Import Paths
- All filter components now imported from `panadero-filters`
- Composable imports remain the same (they're still in the same package)

### 3. Styling
- Components no longer depend on `useCommonSnippets`
- You must pass styling props explicitly

## Benefits of Migration

1. **Reusability** - Use filters in any package
2. **Maintainability** - Single source of truth for filter logic
3. **Flexibility** - Easy to customize and extend
4. **Performance** - Optimized for large datasets
5. **Type Safety** - Full TypeScript support
6. **Documentation** - Comprehensive docs and examples

## Support

If you encounter any issues during migration:

1. Check the examples in `/examples` directory
2. Review the README.md for detailed usage
3. Check the component props in the documentation
4. Ensure all required props are passed to components

## Rollback Plan

If you need to rollback:

1. Revert import changes
2. Remove `panadero-filters` from dependencies
3. Use the old embedded filter components
4. Restore old prop structure

The old filter components are still available in the `panadero-erp-inventory` package for backward compatibility.
