<template>
  <div class="widget-grid">
    <!-- TODO: Implement drag-and-drop for widget reordering
         Currently widgets are just displayed in a static grid -->
    <div class="grid">
      <div
        v-for="widget in widgets"
        :key="widget.id"
        class="widget-item"
        :style="{ gridColumn: `span ${widget.width}`, gridRow: `span ${widget.height}` }"
      >
        <div class="widget-header">
          <h3>{{ widget.title }}</h3>
          <div class="widget-actions" v-if="editable">
            <button @click="$emit('edit', widget)" class="btn-icon">✏️</button>
            <button @click="$emit('delete', widget)" class="btn-icon">🗑️</button>
          </div>
        </div>
        <div class="widget-content">
          <component
            :is="getWidgetComponent(widget.type)"
            :data="getWidgetData(widget)"
            :title="widget.title"
          />
        </div>
      </div>
    </div>
    
    <div class="empty-widgets" v-if="widgets.length === 0">
      <p>No hay widgets en este dashboard. Añade uno para empezar.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import LineChart from './LineChart.vue';
import BarChart from './BarChart.vue';

interface Widget {
  id: string;
  type: string;
  title: string;
  dataSource: string;
  config: string;
  position: number;
  width: number;
  height: number;
}

const props = defineProps<{
  widgets: Widget[];
  editable?: boolean;
}>();

defineEmits(['edit', 'delete']);

function getWidgetComponent(type: string) {
  switch (type) {
    case 'line':
      return LineChart;
    case 'bar':
      return BarChart;
    default:
      // TODO: Support 'table' and 'metric' widget types
      return BarChart;
  }
}

// FIXME: This just returns mock data — should fetch from the data source
function getWidgetData(widget: Widget): any[] {
  // TODO: Parse widget.config and fetch real data
  return [
    { label: 'Ene', value: Math.random() * 100 },
    { label: 'Feb', value: Math.random() * 100 },
    { label: 'Mar', value: Math.random() * 100 },
    { label: 'Abr', value: Math.random() * 100 },
    { label: 'May', value: Math.random() * 100 },
  ];
}
</script>

<style scoped>
.widget-grid {
  width: 100%;
}

.grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 1rem;
  width: 100%;
}

.widget-item {
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 1rem;
  min-height: 200px;
}

.widget-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.widget-header h3 {
  font-size: 1rem;
  margin: 0;
}

.widget-actions {
  display: flex;
  gap: 4px;
}

.btn-icon {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  padding: 4px;
}

.empty-widgets {
  text-align: center;
  padding: 3rem;
  color: #999;
}
</style>
