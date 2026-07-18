<template>
  <div class="line-chart">
    <h4 v-if="title">{{ title }}</h4>
    <!-- TODO: Integrate real charting library (Chart.js, ECharts, etc.)
         Currently just renders divs with heights as a mock visualization -->
    <div class="chart-container">
      <div
        v-for="(point, i) in data"
        :key="i"
        class="bar"
        :style="{ height: getHeight(point) + '%', backgroundColor: color }"
        :title="`${point.label}: ${point.value}`"
      >
        <span class="bar-label">{{ point.label }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface DataPoint {
  label: string;
  value: number;
}

const props = defineProps<{
  data: DataPoint[];
  title?: string;
  color?: string;
}>();

const color = computed(() => props.color || '#4a90d9');

// FIXME: This mock chart doesn't handle negative values
function getHeight(point: DataPoint): number {
  const max = Math.max(...props.data.map(d => d.value), 1);
  return (point.value / max) * 100;
}
</script>

<style scoped>
.line-chart {
  padding: 1rem;
  background: #fff;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

.chart-container {
  display: flex;
  align-items: flex-end;
  gap: 4px;
  height: 200px;
  padding: 1rem 0;
}

.bar {
  flex: 1;
  min-width: 20px;
  background: #4a90d9;
  border-radius: 4px 4px 0 0;
  position: relative;
  transition: height 0.3s ease;
}

.bar-label {
  position: absolute;
  bottom: -20px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.7rem;
  color: #666;
  white-space: nowrap;
}
</style>
