<!--
  FilterContainer Example
  @version 1.0.0
  @date 23-Sep-2025
  @description Example showing how to use FilterContainer for automatic filter rendering
-->
<template>
  <div class="p-6 max-w-6xl mx-auto">
    <h1 class="text-3xl font-bold mb-8 text-gray-900 dark:text-white">FilterContainer Example</h1>
    
    <div class="mb-8">
      <h2 class="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
        Automatic Filter Rendering with FilterContainer
      </h2>
      <p class="text-gray-600 dark:text-gray-400 mb-6">
        FilterContainer automatically renders filter sections based on your configuration. 
        Perfect for when you want to quickly set up filters without manually creating each FilterSection.
      </p>
      
      <!-- FilterContainer automatically renders all filters -->
      <FilterContainer
        :filter-configs="filterConfigs"
        :all-filter-items="allFilterItems"
        :filter-states="filterStates"
        :dark-mode-classes="darkModeClasses"
        :scaling-styles="scalingStyles"
        @select="handleFilterSelect"
      />
    </div>

    <!-- Results -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
      <h3 class="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
        Filtered Results ({{ filteredData.length }} items)
      </h3>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div 
          v-for="item in filteredData.slice(0, 9)" 
          :key="item.id"
          class="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
        >
          <h4 class="font-medium text-gray-900 dark:text-white">{{ item.name }}</h4>
          <p class="text-sm text-gray-600 dark:text-gray-400">{{ item.category }} • {{ item.status }}</p>
          <p class="text-xs text-gray-500 dark:text-gray-400">{{ item.priority }} • {{ item.assignee }}</p>
        </div>
      </div>
    </div>

    <!-- Configuration Display -->
    <div class="bg-gray-50 dark:bg-gray-900 rounded-lg p-6">
      <h3 class="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Filter Configuration</h3>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h4 class="font-medium text-gray-900 dark:text-white mb-2">Filter Configs</h4>
          <pre class="text-xs bg-white dark:bg-gray-800 p-3 rounded border overflow-x-auto">{{ JSON.stringify(filterConfigs, null, 2) }}</pre>
        </div>
        <div>
          <h4 class="font-medium text-gray-900 dark:text-white mb-2">Dependencies</h4>
          <pre class="text-xs bg-white dark:bg-gray-800 p-3 rounded border overflow-x-auto">{{ JSON.stringify(dependencies, null, 2) }}</pre>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { FilterContainer, useCascadingFilters, createLinearDependencies } from '../index.js'

// Mock data
const items = ref([
  { id: 1, name: 'Project Alpha', category: 'Development', status: 'active', priority: 'high', assignee: 'John Doe' },
  { id: 2, name: 'Project Beta', category: 'Design', status: 'pending', priority: 'medium', assignee: 'Jane Smith' },
  { id: 3, name: 'Project Gamma', category: 'Development', status: 'completed', priority: 'low', assignee: 'Bob Johnson' },
  { id: 4, name: 'Project Delta', category: 'Marketing', status: 'active', priority: 'high', assignee: 'Alice Brown' },
  { id: 5, name: 'Project Epsilon', category: 'Design', status: 'pending', priority: 'medium', assignee: 'John Doe' },
  { id: 6, name: 'Project Zeta', category: 'Development', status: 'completed', priority: 'low', assignee: 'Jane Smith' },
  { id: 7, name: 'Project Eta', category: 'Marketing', status: 'active', priority: 'high', assignee: 'Bob Johnson' },
  { id: 8, name: 'Project Theta', category: 'Design', status: 'pending', priority: 'medium', assignee: 'Alice Brown' },
  { id: 9, name: 'Project Iota', category: 'Development', status: 'completed', priority: 'low', assignee: 'John Doe' },
  { id: 10, name: 'Project Kappa', category: 'Marketing', status: 'active', priority: 'high', assignee: 'Jane Smith' }
])

// Filter configurations
const filterConfigs = [
  {
    key: 'category',
    field: 'category',
    label: 'Category',
    pluralLabel: 'Categories',
    searchable: true,
    getValue: (item) => item.category,
    getIcon: (category) => {
      const icons = {
        Development: 'fas fa-code',
        Design: 'fas fa-palette',
        Marketing: 'fas fa-bullhorn'
      }
      return icons[category] || 'fas fa-folder'
    },
    gridClass: 'grid grid-cols-3 gap-3'
  },
  {
    key: 'status',
    field: 'status',
    label: 'Status',
    pluralLabel: 'Statuses',
    searchable: true,
    getValue: (item) => item.status,
    getIcon: (status) => {
      const icons = {
        active: 'fas fa-play-circle',
        pending: 'fas fa-pause-circle',
        completed: 'fas fa-check-circle'
      }
      return icons[status] || 'fas fa-circle'
    },
    gridClass: 'grid grid-cols-3 gap-3'
  },
  {
    key: 'priority',
    field: 'priority',
    label: 'Priority',
    pluralLabel: 'Priorities',
    searchable: true,
    getValue: (item) => item.priority,
    getIcon: (priority) => {
      const icons = {
        high: 'fas fa-exclamation-triangle',
        medium: 'fas fa-exclamation-circle',
        low: 'fas fa-info-circle'
      }
      return icons[priority] || 'fas fa-circle'
    },
    gridClass: 'grid grid-cols-3 gap-3'
  },
  {
    key: 'assignee',
    field: 'assignee',
    label: 'Assignee',
    pluralLabel: 'Assignees',
    searchable: true,
    getValue: (item) => item.assignee,
    getIcon: () => 'fas fa-user',
    gridClass: 'grid grid-cols-2 md:grid-cols-4 gap-3'
  }
]

// Create dependencies: Category → Status → Priority → Assignee
const dependencies = createLinearDependencies(['category', 'status', 'priority', 'assignee'])

// Use cascading filters
const {
  filterStates,
  allFilterItems,
  filteredData,
  selectFilter
} = useCascadingFilters(items, filterConfigs, dependencies)

// Handle filter selection
const handleFilterSelect = (filterKey, value) => {
  selectFilter(filterKey, value)
}

// Mock dark mode classes and scaling styles
const darkModeClasses = {
  text: 'text-gray-900 dark:text-white',
  textSecondary: 'text-gray-600 dark:text-gray-400',
  bgCard: 'bg-white dark:bg-gray-800'
}

const scalingStyles = {
  subtitleFontSize: { fontSize: '1.125rem' },
  smallFontSize: { fontSize: '0.875rem' },
  tinyFontSize: { fontSize: '0.75rem' }
}
</script>
