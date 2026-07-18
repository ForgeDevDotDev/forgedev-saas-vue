<template>
  <div class="bar-chart">
    <h4 v-if="title">{{ title }}</h4>
    <!-- TODO: Replace with real charting library -->
    <div class="bars">
      <div
        v-for="(item, i) in data"
        :key="i"
        class="bar-row"
      >
        <span class="bar-label">{{ item.label }}</span>
        <div class="bar-track">
          <div
            class="bar-fill"
            :style="{ width: getWidth(item.value) + '%', background: getColor(i) }"
          ></div>
        </div>
        <span class="bar-value">{{ item.value }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface DataPoint {
  label: string;
  value: number;
}

const props = defineProps<{
  data: DataPoint[];
  title?: string;
}>();

const colors = ['#4a90d9', '#50c878', '#f5a623', '#d9504a', '#9b59b6'];

function getWidth(value: number): number {
  const max = Math.max(...props.data.map(d => d.value), 1);
  return (value / max) * 100;
}

function getColor(index: number): string {
  return colors[index % colors.length];
}
</script>

<style scoped>
.bar-chart {
  padding: 1rem;
  background: #fff;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

.bars {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 1rem 0;
}

.bar-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.bar-row .bar-label {
  width: 100px;
  font-size: 0.85rem;
  color: #555;
}

.bar-track {
  flex: 1;
  height: 24px;
  background: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.3s ease;
}

.bar-value {
  width: 50px;
  text-align: right;
  font-size: 0.85rem;
  color: #333;
}
</style>
