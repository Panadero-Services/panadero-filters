<!--
  Cascading Filters Example
  @version 1.0.0
  @date 23-Sep-2025
  @description Example showing cascading filters with dependencies
-->
<template>
  <div class="p-6 max-w-6xl mx-auto">
    <h1 class="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Cascading Filters Example</h1>
    
    <!-- Products Example -->
    <div class="mb-12">
      <h2 class="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Products: Type → Group → Brand</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <FilterSection
          title="Product Type"
          :items="productTypeItems"
          :selected-value="selectedProductType"
          :dark-mode-classes="darkModeClasses"
          :scaling-styles="scalingStyles"
          @select="selectProductType"
        />
        
        <FilterSection
          title="Product Group"
          :items="productGroupItems"
          :selected-value="selectedProductGroup"
          :dark-mode-classes="darkModeClasses"
          :scaling-styles="scalingStyles"
          @select="selectProductGroup"
        />
        
        <FilterSection
          title="Brand"
          :items="brandItems"
          :selected-value="selectedBrand"
          :dark-mode-classes="darkModeClasses"
          :scaling-styles="scalingStyles"
          @select="selectBrand"
        />
      </div>
      
      <div class="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-6">
        <p class="text-sm text-blue-800 dark:text-blue-200">
          <strong>Cascading Logic:</strong> Selecting Product Type resets Group and Brand. 
          Selecting Group resets Brand. Each filter only shows options available for the current selection.
        </p>
      </div>
      
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 class="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
          Filtered Products ({{ filteredProducts.length }} items)
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div 
            v-for="product in filteredProducts.slice(0, 6)" 
            :key="product.id"
            class="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
          >
            <h4 class="font-medium text-gray-900 dark:text-white">{{ product.name }}</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">{{ product.product_type?.name }} • {{ product.product_group?.name }}</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">{{ product.brand?.name }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Orders Example -->
    <div class="mb-12">
      <h2 class="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Orders: Status → Priority → Customer</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <FilterSection
          title="Order Status"
          :items="orderStatusItems"
          :selected-value="selectedOrderStatus"
          :dark-mode-classes="darkModeClasses"
          :scaling-styles="scalingStyles"
          @select="selectOrderStatus"
        />
        
        <FilterSection
          title="Priority"
          :items="priorityItems"
          :selected-value="selectedPriority"
          :dark-mode-classes="darkModeClasses"
          :scaling-styles="scalingStyles"
          @select="selectPriority"
        />
        
        <FilterSection
          title="Customer"
          :items="customerItems"
          :selected-value="selectedCustomer"
          :dark-mode-classes="darkModeClasses"
          :scaling-styles="scalingStyles"
          @select="selectCustomer"
        />
      </div>
      
      <div class="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 mb-6">
        <p class="text-sm text-green-800 dark:text-green-200">
          <strong>Cascading Logic:</strong> Selecting Status resets Priority and Customer. 
          Selecting Priority resets Customer. Each filter shows only relevant options.
        </p>
      </div>
      
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 class="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
          Filtered Orders ({{ filteredOrders.length }} items)
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div 
            v-for="order in filteredOrders.slice(0, 6)" 
            :key="order.id"
            class="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
          >
            <h4 class="font-medium text-gray-900 dark:text-white">{{ order.order_number }}</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">{{ order.status }} • {{ order.priority }}</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">{{ order.customer }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Filter State Debug -->
    <div class="bg-gray-50 dark:bg-gray-900 rounded-lg p-6">
      <h3 class="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Filter States Debug</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h4 class="font-medium text-gray-900 dark:text-white mb-2">Products</h4>
          <pre class="text-xs bg-white dark:bg-gray-800 p-3 rounded border overflow-x-auto">{{ JSON.stringify({
            productType: selectedProductType,
            productGroup: selectedProductGroup,
            brand: selectedBrand
          }, null, 2) }}</pre>
        </div>
        <div>
          <h4 class="font-medium text-gray-900 dark:text-white mb-2">Orders</h4>
          <pre class="text-xs bg-white dark:bg-gray-800 p-3 rounded border overflow-x-auto">{{ JSON.stringify({
            status: selectedOrderStatus,
            priority: selectedPriority,
            customer: selectedCustomer
          }, null, 2) }}</pre>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { FilterSection, useCascadingFilters, createLinearDependencies } from '../index.js'

// Mock data
const products = ref([
  { id: 1, name: 'Steel Rod', product_type: { name: 'bulk' }, product_group: { name: 'Steel' }, brand: { name: 'Toyota' } },
  { id: 2, name: 'Aluminum Sheet', product_type: { name: 'bulk' }, product_group: { name: 'Aluminum' }, brand: { name: 'BMW' } },
  { id: 3, name: 'Copper Wire', product_type: { name: 'normal' }, product_group: { name: 'Copper' }, brand: { name: 'Intel' } },
  { id: 4, name: 'Steel Beam', product_type: { name: 'bulk' }, product_group: { name: 'Steel' }, brand: { name: 'BMW' } },
  { id: 5, name: 'Aluminum Pipe', product_type: { name: 'bulk' }, product_group: { name: 'Aluminum' }, brand: { name: 'Toyota' } },
  { id: 6, name: 'Steel Wire', product_type: { name: 'normal' }, product_group: { name: 'Steel' }, brand: { name: 'Intel' } },
  { id: 7, name: 'Aluminum Foil', product_type: { name: 'bulk' }, product_group: { name: 'Aluminum' }, brand: { name: 'BMW' } },
  { id: 8, name: 'Copper Sheet', product_type: { name: 'normal' }, product_group: { name: 'Copper' }, brand: { name: 'Toyota' } }
])

const orders = ref([
  { id: 1, order_number: 'ORD-001', status: 'pending', priority: 'high', customer: 'John Doe' },
  { id: 2, order_number: 'ORD-002', status: 'completed', priority: 'medium', customer: 'Jane Smith' },
  { id: 3, order_number: 'ORD-003', status: 'pending', priority: 'low', customer: 'Bob Johnson' },
  { id: 4, order_number: 'ORD-004', status: 'shipped', priority: 'high', customer: 'Alice Brown' },
  { id: 5, order_number: 'ORD-005', status: 'completed', priority: 'medium', customer: 'John Doe' },
  { id: 6, order_number: 'ORD-006', status: 'pending', priority: 'high', customer: 'Jane Smith' },
  { id: 7, order_number: 'ORD-007', status: 'shipped', priority: 'low', customer: 'Bob Johnson' },
  { id: 8, order_number: 'ORD-008', status: 'completed', priority: 'high', customer: 'Alice Brown' }
])

// Products filter configurations
const productFilterConfigs = [
  {
    key: 'productType',
    field: 'product_type.name',
    label: 'Type',
    pluralLabel: 'Types',
    searchable: true,
    getValue: (product) => product.product_type?.name,
    getIcon: (type) => {
      const icons = { 'normal': 'fas fa-box', 'bulk': 'fas fa-weight-hanging', 'liquid': 'fas fa-tint' }
      return icons[type] || 'fas fa-cube'
    }
  },
  {
    key: 'productGroup',
    field: 'product_group.name',
    label: 'Group',
    pluralLabel: 'Groups',
    searchable: true,
    getValue: (product) => product.product_group?.name,
    getIcon: () => 'fas fa-cube'
  },
  {
    key: 'brand',
    field: 'brand.name',
    label: 'Brand',
    pluralLabel: 'Brands',
    searchable: true,
    getValue: (product) => product.brand?.name,
    getIcon: () => 'fas fa-tag'
  }
]

// Orders filter configurations
const orderFilterConfigs = [
  {
    key: 'status',
    field: 'status',
    label: 'Status',
    pluralLabel: 'Statuses',
    searchable: true,
    getValue: (order) => order.status,
    getIcon: (status) => {
      const icons = {
        pending: 'fas fa-clock',
        completed: 'fas fa-check-circle',
        shipped: 'fas fa-truck',
        cancelled: 'fas fa-times-circle'
      }
      return icons[status] || 'fas fa-file'
    }
  },
  {
    key: 'priority',
    field: 'priority',
    label: 'Priority',
    pluralLabel: 'Priorities',
    searchable: true,
    getValue: (order) => order.priority,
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
    key: 'customer',
    field: 'customer',
    label: 'Customer',
    pluralLabel: 'Customers',
    searchable: true,
    getValue: (order) => order.customer,
    getIcon: () => 'fas fa-user'
  }
]

// Create dependencies using helper function
const productDependencies = createLinearDependencies(['productType', 'productGroup', 'brand'])
const orderDependencies = createLinearDependencies(['status', 'priority', 'customer'])

// Use cascading filters for products
const {
  filterStates: productFilterStates,
  allFilterItems: productFilterItems,
  filteredData: filteredProducts,
  selectFilter: selectProductFilter
} = useCascadingFilters(products, productFilterConfigs, productDependencies)

// Use cascading filters for orders
const {
  filterStates: orderFilterStates,
  allFilterItems: orderFilterItems,
  filteredData: filteredOrders,
  selectFilter: selectOrderFilter
} = useCascadingFilters(orders, orderFilterConfigs, orderDependencies)

// Products computed properties
const selectedProductType = computed({
  get: () => productFilterStates.value.productType,
  set: (value) => selectProductFilter('productType', value)
})

const selectedProductGroup = computed({
  get: () => productFilterStates.value.productGroup,
  set: (value) => selectProductFilter('productGroup', value)
})

const selectedBrand = computed({
  get: () => productFilterStates.value.brand,
  set: (value) => selectProductFilter('brand', value)
})

const productTypeItems = computed(() => productFilterItems.value.productType || [])
const productGroupItems = computed(() => productFilterItems.value.productGroup || [])
const brandItems = computed(() => productFilterItems.value.brand || [])

// Orders computed properties
const selectedOrderStatus = computed({
  get: () => orderFilterStates.value.status,
  set: (value) => selectOrderFilter('status', value)
})

const selectedPriority = computed({
  get: () => orderFilterStates.value.priority,
  set: (value) => selectOrderFilter('priority', value)
})

const selectedCustomer = computed({
  get: () => orderFilterStates.value.customer,
  set: (value) => selectOrderFilter('customer', value)
})

const orderStatusItems = computed(() => orderFilterItems.value.status || [])
const priorityItems = computed(() => orderFilterItems.value.priority || [])
const customerItems = computed(() => orderFilterItems.value.customer || [])

// Action methods
const selectProductType = (type) => selectProductFilter('productType', type)
const selectProductGroup = (group) => selectProductFilter('productGroup', group)
const selectBrand = (brand) => selectProductFilter('brand', brand)

const selectOrderStatus = (status) => selectOrderFilter('status', status)
const selectPriority = (priority) => selectOrderFilter('priority', priority)
const selectCustomer = (customer) => selectOrderFilter('customer', customer)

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
