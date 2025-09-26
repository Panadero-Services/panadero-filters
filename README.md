# Panadero Filters Module

**Version:** 1.0.14
**Release Date:** 23 September 2025  
**Status:** Production Ready

A generic, cascading filter system for any entity - reusable across all panadero packages.

## Features

- ✅ **Generic & Reusable** - Works with any entity (products, orders, customers, etc.)
- ✅ **Cascading Filters** - Parent filters automatically reset and filter child filters
- ✅ **Configurable Dependencies** - Define filter relationships via configuration
- ✅ **Smart Filtering** - Child filters only show options available for current parent selection
- ✅ **No Hardcoding** - All logic is driven by configuration objects
- ✅ **Vue 3 Compatible** - Built with Vue 3 Composition API
- ✅ **TypeScript Ready** - Full TypeScript support
- ✅ **Dark Mode Support** - Built-in dark mode styling
- ✅ **Responsive Design** - Mobile-first responsive components

## Installation

```bash
npm install panadero-filters
```

## Quick Start

### Basic Usage

```vue
<template>
  <div>
    <FilterSection
      title="Filter by Status"
      :items="statusItems"
      :selected-value="selectedStatus"
      @select="selectStatus"
    />
    
    <FilterSection
      title="Filter by Priority"
      :items="priorityItems"
      :selected-value="selectedPriority"
      @select="selectPriority"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { FilterSection, useGenericFilters } from 'panadero-filters'

const data = ref([
  { id: 1, name: 'Task 1', status: 'pending', priority: 'high' },
  { id: 2, name: 'Task 2', status: 'completed', priority: 'medium' },
  // ... more data
])

const filterConfigs = [
  {
    key: 'status',
    field: 'status',
    label: 'Status',
    pluralLabel: 'Statuses',
    searchable: true,
    getValue: (item) => item.status,
    getIcon: (status) => getStatusIcon(status)
  },
  {
    key: 'priority',
    field: 'priority',
    label: 'Priority',
    pluralLabel: 'Priorities',
    searchable: true,
    getValue: (item) => item.priority,
    getIcon: (priority) => getPriorityIcon(priority)
  }
]

const {
  filterStates,
  allFilterItems,
  filteredData,
  selectFilter
} = useGenericFilters(data, filterConfigs)

const selectedStatus = computed({
  get: () => filterStates.value.status,
  set: (value) => selectFilter('status', value)
})

const selectedPriority = computed({
  get: () => filterStates.value.priority,
  set: (value) => selectFilter('priority', value)
})

const statusItems = computed(() => allFilterItems.value.status || [])
const priorityItems = computed(() => allFilterItems.value.priority || [])
</script>
```

### Cascading Filters

```vue
<template>
  <FilterContainer
    :filter-configs="filterConfigs"
    :all-filter-items="allFilterItems"
    :filter-states="filterStates"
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
  },
  {
    key: 'brand',
    field: 'brand',
    label: 'Brand',
    pluralLabel: 'Brands',
    getValue: (item) => item.brand,
    getIcon: () => 'fas fa-tag'
  }
]

// Create linear dependencies: Category → Subcategory → Brand
const dependencies = createLinearDependencies(['category', 'subcategory', 'brand'])

const {
  filterStates,
  allFilterItems,
  filteredData,
  selectFilter
} = useCascadingFilters(data, filterConfigs, dependencies)

const handleFilterSelect = (filterKey, value) => {
  selectFilter(filterKey, value)
}
</script>
```

## Components

### FilterCard

Individual filter item component.

```vue
<FilterCard
  :label="'High Priority'"
  :count="5"
  :is-selected="true"
  :icon="'fas fa-exclamation-triangle'"
  @click="selectPriority('high')"
/>
```

### FilterSection

Container for multiple filter cards.

```vue
<FilterSection
  title="Filter by Priority"
  :items="priorityItems"
  :selected-value="selectedPriority"
  grid-class="grid grid-cols-3 gap-3"
  @select="selectPriority"
/>
```

### FilterContainer

Automatically renders filter sections based on configuration.

```vue
<FilterContainer
  :filter-configs="filterConfigs"
  :all-filter-items="allFilterItems"
  :filter-states="filterStates"
  @select="handleFilterSelect"
/>
```

## Composables

### useGenericFilters

Basic filtering without dependencies.

```javascript
const {
  filterStates,      // Reactive filter states
  searchQuery,       // Search query
  allFilterItems,    // Computed filter items
  filteredData,      // Computed filtered data
  stats,            // Computed statistics
  selectFilter,     // Function to select filter
  clearAllFilters   // Function to clear all filters
} = useGenericFilters(data, filterConfigs)
```

### useCascadingFilters

Advanced filtering with dependencies.

```javascript
const {
  filterStates,      // Reactive filter states
  searchQuery,       // Search query
  allFilterItems,    // Computed filter items (with dependency filtering)
  filteredData,      // Computed filtered data
  stats,            // Computed statistics
  selectFilter,     // Function to select filter (with cascading reset)
  clearAllFilters   // Function to clear all filters
} = useCascadingFilters(data, filterConfigs, dependencies)
```

## Configuration

### Filter Configuration

```javascript
const filterConfig = {
  key: 'status',                    // Unique identifier
  field: 'status',                  // Data field to filter on
  label: 'Status',                  // Display label
  pluralLabel: 'Statuses',          // Plural form for "All" option
  searchable: true,                 // Include in search functionality
  getValue: (item) => item.status,  // Custom value extraction function
  getIcon: (value) => getIcon(value), // Custom icon function
  gridClass: 'grid grid-cols-3 gap-3' // Custom grid class
}
```

### Dependencies Configuration

```javascript
const dependencies = [
  {
    filterKey: 'category',        // The filter that has dependencies
    dependsOn: [],                // Filters this one depends on
    resets: ['subcategory', 'brand'] // Filters to reset when this changes
  },
  {
    filterKey: 'subcategory',
    dependsOn: ['category'],
    resets: ['brand']
  },
  {
    filterKey: 'brand',
    dependsOn: ['category', 'subcategory'],
    resets: []
  }
]
```

## Utility Functions

### Helper Functions

```javascript
import { 
  createFilterConfig,
  createDependency,
  createLinearDependencies,
  createTreeDependencies,
  getFilterIcon,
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

// Create linear dependencies (A → B → C)
const deps = createLinearDependencies(['category', 'subcategory', 'brand'])

// Create tree dependencies (A → B, A → C)
const treeDeps = createTreeDependencies('status', ['priority', 'assignee'])

// Get icon for filter value
const icon = getFilterIcon('status', 'pending') // 'fas fa-clock'
```

### Common Configurations

```javascript
import { commonFilterConfigs, commonDependencies } from 'panadero-filters'

// Use pre-built configurations
const productConfigs = commonFilterConfigs.product
const productDeps = commonDependencies.product

const orderConfigs = commonFilterConfigs.order
const orderDeps = commonDependencies.order
```

## Examples

Check out the `/examples` directory for complete examples:

- **BasicFiltersExample.vue** - Basic filtering without dependencies
- **CascadingFiltersExample.vue** - Cascading filters with dependencies
- **FilterContainerExample.vue** - Using FilterContainer for automatic rendering

## Styling

The components use Tailwind CSS classes and support dark mode. You can customize the appearance by passing `darkModeClasses` and `scalingStyles` props:

```vue
<FilterSection
  :dark-mode-classes="{
    text: 'text-gray-900 dark:text-white',
    textSecondary: 'text-gray-600 dark:text-gray-400',
    bgCard: 'bg-white dark:bg-gray-800'
  }"
  :scaling-styles="{
    subtitleFontSize: { fontSize: '1.125rem' },
    smallFontSize: { fontSize: '0.875rem' },
    tinyFontSize: { fontSize: '0.75rem' }
  }"
/>
```

## TypeScript Support

The package includes full TypeScript definitions:

```typescript
import type { FilterConfig, Dependency, FilterItem } from 'panadero-filters'

const filterConfig: FilterConfig = {
  key: 'status',
  field: 'status',
  label: 'Status',
  pluralLabel: 'Statuses',
  searchable: true,
  getValue: (item: any) => item.status,
  getIcon: (value: string) => getIcon(value)
}
```

## Browser Support

- Chrome >= 87
- Firefox >= 78
- Safari >= 14
- Edge >= 88

## License

MIT

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Changelog

### 1.0.0
- Initial release
- Generic filter system
- Cascading filters with dependencies
- Vue 3 Composition API support
- Dark mode support
- TypeScript definitions
