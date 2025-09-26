// v1.0.0 - Filter helper utilities for panadero-filters

/**
 * Create a filter configuration object with common defaults
 * @param {Object} config - Filter configuration
 * @returns {Object} Complete filter configuration
 */
export function createFilterConfig(config) {
  return {
    searchable: true,
    getValue: (item) => item[config.field],
    getIcon: () => 'fas fa-cube',
    ...config
  }
}

/**
 * Create a dependency configuration object
 * @param {string} filterKey - The filter that has dependencies
 * @param {string[]} dependsOn - Filters this one depends on
 * @param {string[]} resets - Filters to reset when this changes
 * @returns {Object} Dependency configuration
 */
export function createDependency(filterKey, dependsOn = [], resets = []) {
  return {
    filterKey,
    dependsOn,
    resets
  }
}

/**
 * Create a linear dependency chain (A → B → C)
 * @param {string[]} filterKeys - Array of filter keys in dependency order
 * @returns {Array} Array of dependency configurations
 */
export function createLinearDependencies(filterKeys) {
  return filterKeys.map((key, index) => {
    const dependsOn = index === 0 ? [] : [filterKeys[index - 1]]
    const resets = index === filterKeys.length - 1 ? [] : filterKeys.slice(index + 1)
    return createDependency(key, dependsOn, resets)
  })
}

/**
 * Create tree dependencies (A → B, A → C)
 * @param {string} parentKey - Parent filter key
 * @param {string[]} childKeys - Child filter keys
 * @returns {Array} Array of dependency configurations
 */
export function createTreeDependencies(parentKey, childKeys) {
  const dependencies = [
    createDependency(parentKey, [], childKeys)
  ]
  
  childKeys.forEach(childKey => {
    dependencies.push(createDependency(childKey, [parentKey], []))
  })
  
  return dependencies
}

/**
 * Common icon mappings for different filter types
 */
export const iconMappings = {
  status: {
    active: 'fas fa-check-circle',
    inactive: 'fas fa-pause-circle',
    pending: 'fas fa-clock',
    completed: 'fas fa-check-circle',
    cancelled: 'fas fa-times-circle',
    shipped: 'fas fa-truck'
  },
  priority: {
    high: 'fas fa-exclamation-triangle',
    medium: 'fas fa-exclamation-circle',
    low: 'fas fa-info-circle'
  },
  type: {
    normal: 'fas fa-box',
    bulk: 'fas fa-weight-hanging',
    liquid: 'fas fa-tint',
    service: 'fas fa-cogs'
  },
  category: {
    default: 'fas fa-tag'
  },
  brand: {
    default: 'fas fa-tag'
  },
  user: {
    default: 'fas fa-user'
  },
  date: {
    default: 'fas fa-calendar'
  }
}

/**
 * Get icon for a filter value based on type and value
 * @param {string} filterType - Type of filter (status, priority, etc.)
 * @param {string} value - Filter value
 * @returns {string} CSS class for icon
 */
export function getFilterIcon(filterType, value) {
  const mapping = iconMappings[filterType]
  if (!mapping) return iconMappings.category.default
  
  return mapping[value] || mapping.default || 'fas fa-cube'
}

/**
 * Common filter configurations for different entity types
 */
export const commonFilterConfigs = {
  // Product filters
  product: [
    createFilterConfig({
      key: 'productType',
      field: 'product_type.name',
      label: 'Type',
      pluralLabel: 'Types',
      getValue: (item) => item.product_type?.name,
      getIcon: (value) => getFilterIcon('type', value)
    }),
    createFilterConfig({
      key: 'productGroup',
      field: 'product_group.name',
      label: 'Group',
      pluralLabel: 'Groups',
      getValue: (item) => item.product_group?.name,
      getIcon: () => getFilterIcon('category', 'default')
    }),
    createFilterConfig({
      key: 'brand',
      field: 'brand.name',
      label: 'Brand',
      pluralLabel: 'Brands',
      getValue: (item) => item.brand?.name,
      getIcon: () => getFilterIcon('brand', 'default')
    })
  ],
  
  // Order filters
  order: [
    createFilterConfig({
      key: 'status',
      field: 'status',
      label: 'Status',
      pluralLabel: 'Statuses',
      getIcon: (value) => getFilterIcon('status', value)
    }),
    createFilterConfig({
      key: 'priority',
      field: 'priority',
      label: 'Priority',
      pluralLabel: 'Priorities',
      getIcon: (value) => getFilterIcon('priority', value)
    }),
    createFilterConfig({
      key: 'assignee',
      field: 'assignee.name',
      label: 'Assignee',
      pluralLabel: 'Assignees',
      getValue: (item) => item.assignee?.name,
      getIcon: () => getFilterIcon('user', 'default')
    })
  ],
  
  // Customer filters
  customer: [
    createFilterConfig({
      key: 'status',
      field: 'status',
      label: 'Status',
      pluralLabel: 'Statuses',
      getIcon: (value) => getFilterIcon('status', value)
    }),
    createFilterConfig({
      key: 'country',
      field: 'country',
      label: 'Country',
      pluralLabel: 'Countries',
      getIcon: () => 'fas fa-flag'
    }),
    createFilterConfig({
      key: 'customerType',
      field: 'customer_type',
      label: 'Type',
      pluralLabel: 'Types',
      getIcon: (value) => {
        const icons = {
          individual: 'fas fa-user',
          business: 'fas fa-building',
          wholesale: 'fas fa-truck',
          retail: 'fas fa-store'
        }
        return icons[value] || 'fas fa-user'
      }
    })
  ]
}

/**
 * Common dependency configurations
 */
export const commonDependencies = {
  // Linear: Type → Group → Brand
  product: createLinearDependencies(['productType', 'productGroup', 'brand']),
  
  // Linear: Status → Priority → Assignee
  order: createLinearDependencies(['status', 'priority', 'assignee']),
  
  // Tree: Status → Priority, Status → Assignee
  customer: createTreeDependencies('status', ['country', 'customerType'])
}
