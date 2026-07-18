<template>
  <div class="analytics-view">
    <h1>Analytics</h1>
    
    <!-- Summary cards -->
    <div class="summary-cards">
      <div class="card" v-for="(value, key) in summaryData" :key="key">
        <h3>{{ formatKey(key as string) }}</h3>
        <p class="big-number">{{ value?.total || 0 }}</p>
        <p class="sub-text">{{ value?.count || 0 }} eventos</p>
      </div>
    </div>
    
    <!-- Charts row -->
    <div class="charts-row">
      <div class="chart-card">
        <LineChart :data="lineChartData" title="Eventos por tipo" />
      </div>
      <div class="chart-card">
        <BarChart :data="barChartData" title="Eventos por etiqueta" />
      </div>
    </div>
    
    <!-- Data table -->
    <div class="table-section">
      <h2>Eventos recientes</h2>
      
      <div class="filters">
        <select v-model="eventTypeFilter" @change="onFilterChange">
          <option value="">Todos los tipos</option>
          <option value="hires">Contrataciones</option>
          <option value="departures">Salidas</option>
          <option value="training_completed">Formación completada</option>
          <option value="performance_review">Revisión de rendimiento</option>
          <option value="payroll_processed">Nóminas procesadas</option>
        </select>
      </div>
      
      <!-- Missing loading state — FIXME -->
      <DataTable
        :columns="columns"
        :rows="analyticsStore.events"
        :show-pagination="true"
        :page="analyticsStore.currentPage"
        :total-pages="analyticsStore.totalPages"
        @prev="analyticsStore.prevPage()"
        @next="analyticsStore.nextPage()"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useAnalyticsStore } from '@/stores/analytics';
import LineChart from '@/components/LineChart.vue';
import BarChart from '@/components/BarChart.vue';
import DataTable from '@/components/DataTable.vue';

const analyticsStore = useAnalyticsStore();

const eventTypeFilter = ref('');

const columns = [
  { key: 'eventType', label: 'Tipo de evento', format: 'text' as const },
  { key: 'label', label: 'Etiqueta', format: 'text' as const },
  { key: 'value', label: 'Valor', format: 'number' as const },
  { key: 'createdAt', label: 'Fecha', format: 'date' as const },
];

const summaryData = computed(() => analyticsStore.summary?.byType || {});

const lineChartData = computed(() => {
  // FIXME: This is just derived from summary data, not actual time series
  const data: any[] = [];
  for (const [key, value] of Object.entries(summaryData.value)) {
    data.push({ label: formatKey(key), value: (value as any)?.count || 0 });
  }
  return data;
});

const barChartData = computed(() => {
  // TODO: Get real aggregate data from the store
  const labels: any = {};
  for (const event of analyticsStore.events) {
    if (!labels[event.label]) {
      labels[event.label] = 0;
    }
    labels[event.label]++;
  }
  return Object.entries(labels).map(([label, count]) => ({
    label,
    value: count as number,
  }));
});

function formatKey(key: string): string {
  const map: Record<string, string> = {
    hires: 'Contrataciones',
    departures: 'Salidas',
    training_completed: 'Formación',
    performance_review: 'Rendimiento',
    payroll_processed: 'Nóminas',
  };
  return map[key] || key;
}

async function onFilterChange() {
  await analyticsStore.fetchEvents(1, 20, eventTypeFilter.value || undefined);
}

onMounted(async () => {
  // FIXME: Missing loading indicator
  await Promise.all([
    analyticsStore.fetchEvents(),
    analyticsStore.fetchSummary(),
  ]);
});
</script>

<style scoped>
.analytics-view {
  padding: 1rem;
}

h1 {
  color: #1a1a2e;
  margin-bottom: 1.5rem;
}

.summary-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.card {
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 1.5rem;
}

.card h3 {
  font-size: 0.85rem;
  color: #777;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
}

.big-number {
  font-size: 2rem;
  font-weight: 700;
  color: #1a1a2e;
}

.sub-text {
  font-size: 0.85rem;
  color: #999;
}

.charts-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 2rem;
}

.chart-card {
  background: #fff;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  padding: 1rem;
}

.table-section {
  background: #fff;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  padding: 1.5rem;
}

.table-section h2 {
  font-size: 1.1rem;
  margin-bottom: 1rem;
  color: #1a1a2e;
}

.filters {
  margin-bottom: 1rem;
}

.filters select {
  padding: 0.5rem 1rem;
  border: 1px solid #ddd;
  border-radius: 4px;
}
</style>
