<!--
  Basic Filters Example
  @version 1.0.0
  @date 23-Sep-2025
  @description Basic example showing how to use panadero-filters
-->
<template>
  <div class="p-6 max-w-4xl mx-auto">
    <h1 class="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Basic Filters Example</h1>
    
    <!-- Filter Sections -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <FilterSection
        title="Filter by Status"
        :items="statusItems"
        :selected-value="selectedStatus"
        :dark-mode-classes="darkModeClasses"
        :scaling-styles="scalingStyles"
        @select="selectStatus"
      />
      
      <FilterSection
        title="Filter by Priority"
        :items="priorityItems"
        :selected-value="selectedPriority"
        :dark-mode-classes="darkModeClasses"
        :scaling-styles="scalingStyles"
        @select="selectPriority"
      />
      
      <FilterSection
        title="Filter by Assignee"
        :items="assigneeItems"
        :selected-value="selectedAssignee"
        :dark-mode-classes="darkModeClasses"
        :scaling-styles="scalingStyles"
        @select="selectAssignee"
      />
    </div>

    <!-- Results -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <h2 class="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
        Filtered Results ({{ filteredTasks.length }} tasks)
      </h2>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div 
          v-for="task in filteredTasks" 
          :key="task.id"
          class="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
        >
          <div class="flex items-center justify-between mb-2">
            <h3 class="font-medium text-gray-900 dark:text-white">{{ task.title }}</h3>
            <span :class="getPriorityClass(task.priority)" class="px-2 py-1 rounded-full text-xs font-medium">
              {{ task.priority }}
            </span>
          </div>
          <p class="text-sm text-gray-600 dark:text-gray-400 mb-2">{{ task.description }}</p>
          <div class="flex items-center justify-between text-sm">
            <span class="text-gray-500 dark:text-gray-400">{{ task.assignee }}</span>
            <span :class="getStatusClass(task.status)" class="px-2 py-1 rounded-full text-xs">
              {{ task.status }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Filter Summary -->
    <div class="mt-6 bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
      <h3 class="font-medium text-gray-900 dark:text-white mb-2">Active Filters:</h3>
      <div class="flex flex-wrap gap-2">
        <span v-if="selectedStatus !== 'all'" class="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm">
          Status: {{ selectedStatus }}
        </span>
        <span v-if="selectedPriority !== 'all'" class="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm">
          Priority: {{ selectedPriority }}
        </span>
        <span v-if="selectedAssignee !== 'all'" class="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm">
          Assignee: {{ selectedAssignee }}
        </span>
        <button 
          v-if="hasActiveFilters"
          @click="clearAllFilters"
          class="px-3 py-1 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded-full text-sm hover:bg-red-200 dark:hover:bg-red-800 transition-colors"
        >
          Clear All
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { FilterSection, useGenericFilters, commonFilterConfigs, commonDependencies } from '../index.js'

// Mock data
const tasks = ref([
  { id: 1, title: 'Fix login bug', description: 'User cannot login with special characters', status: 'pending', priority: 'high', assignee: 'John Doe' },
  { id: 2, title: 'Add dark mode', description: 'Implement dark mode toggle', status: 'completed', priority: 'medium', assignee: 'Jane Smith' },
  { id: 3, title: 'Update documentation', description: 'Update API documentation', status: 'pending', priority: 'low', assignee: 'Bob Johnson' },
  { id: 4, title: 'Performance optimization', description: 'Optimize database queries', status: 'in-progress', priority: 'high', assignee: 'Alice Brown' },
  { id: 5, title: 'Add unit tests', description: 'Write tests for user service', status: 'pending', priority: 'medium', assignee: 'John Doe' },
  { id: 6, title: 'Code review', description: 'Review pull request #123', status: 'completed', priority: 'low', assignee: 'Jane Smith' },
  { id: 7, title: 'Deploy to staging', description: 'Deploy latest changes to staging', status: 'in-progress', priority: 'high', assignee: 'Bob Johnson' },
  { id: 8, title: 'Update dependencies', description: 'Update npm packages', status: 'pending', priority: 'medium', assignee: 'Alice Brown' }
])

// Filter configurations
const filterConfigs = [
  {
    key: 'status',
    field: 'status',
    label: 'Status',
    pluralLabel: 'Statuses',
    searchable: true,
    getValue: (task) => task.status,
    getIcon: (status) => {
      const icons = {
        pending: 'fas fa-clock',
        completed: 'fas fa-check-circle',
        'in-progress': 'fas fa-spinner'
      }
      return icons[status] || 'fas fa-circle'
    }
  },
  {
    key: 'priority',
    field: 'priority',
    label: 'Priority',
    pluralLabel: 'Priorities',
    searchable: true,
    getValue: (task) => task.priority,
    getIcon: (priority) => {
      const icons = {
        high: 'fas fa-exclamation-triangle',
        medium: 'fas fa-exclamation-circle',
        low: 'fas fa-info-circle'
      }
      return icons[priority] || 'fas fa-circle'
    }
  },
  {
    key: 'assignee',
    field: 'assignee',
    label: 'Assignee',
    pluralLabel: 'Assignees',
    searchable: true,
    getValue: (task) => task.assignee,
    getIcon: () => 'fas fa-user'
  }
]

// Use generic filters
const {
  filterStates,
  allFilterItems,
  filteredData: filteredTasks,
  selectFilter,
  clearAllFilters
} = useGenericFilters(tasks, filterConfigs)

// Computed properties for template
const selectedStatus = computed({
  get: () => filterStates.value.status,
  set: (value) => selectFilter('status', value)
})

const selectedPriority = computed({
  get: () => filterStates.value.priority,
  set: (value) => selectFilter('priority', value)
})

const selectedAssignee = computed({
  get: () => filterStates.value.assignee,
  set: (value) => selectFilter('assignee', value)
})

const statusItems = computed(() => allFilterItems.value.status || [])
const priorityItems = computed(() => allFilterItems.value.priority || [])
const assigneeItems = computed(() => allFilterItems.value.assignee || [])

// Action methods
const selectStatus = (status) => selectFilter('status', status)
const selectPriority = (priority) => selectFilter('priority', priority)
const selectAssignee = (assignee) => selectFilter('assignee', assignee)

// Helper methods
const hasActiveFilters = computed(() => {
  return selectedStatus.value !== 'all' || selectedPriority.value !== 'all' || selectedAssignee.value !== 'all'
})

const getPriorityClass = (priority) => {
  const classes = {
    high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
  }
  return classes[priority] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
}

const getStatusClass = (status) => {
  const classes = {
    pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
  }
  return classes[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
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
