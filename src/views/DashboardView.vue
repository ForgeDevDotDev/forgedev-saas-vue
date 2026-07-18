<template>
  <div class="dashboard-view">
    <h1>Dashboard</h1>
    
    <div class="dashboard-header">
      <select v-model="selectedDashboardId" @change="onDashboardChange">
        <option value="">Selecciona un dashboard</option>
        <option v-for="d in dashboardStore.dashboards" :key="d.id" :value="d.id">
          {{ d.name }}
        </option>
      </select>
      <button @click="showCreate = !showCreate" class="btn-create">+ Nuevo Dashboard</button>
    </div>
    
    <!-- Create new dashboard -->
    <div class="create-form" v-if="showCreate">
      <input v-model="newDashboardName" placeholder="Nombre del dashboard" />
      <button @click="createDashboard">Crear</button>
    </div>
    
    <!-- Loading state -->
    <!-- FIXME: Missing loading states in most views — this one has it but others don't -->
    <div v-if="dashboardStore.loading" class="loading">
      Cargando...
    </div>
    
    <!-- Widget grid -->
    <WidgetGrid
      v-else-if="dashboardStore.widgets.length > 0"
      :widgets="dashboardStore.sortedWidgets"
      :editable="authStore.isAdmin"
      @edit="editWidget"
      @delete="deleteWidget"
    />
    
    <div class="empty" v-else>
      <p>Selecciona o crea un dashboard para empezar.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { useDashboardStore } from '@/stores/dashboard';
import { useAuthStore } from '@/stores/auth';
import WidgetGrid from '@/components/WidgetGrid.vue';

const dashboardStore = useDashboardStore();
const authStore = useAuthStore();

const selectedDashboardId = ref('');
const showCreate = ref(false);
const newDashboardName = ref('');

onMounted(async () => {
  await dashboardStore.fetchDashboards();
  if (dashboardStore.dashboards.length > 0) {
    selectedDashboardId.value = dashboardStore.dashboards[0].id;
    await dashboardStore.fetchDashboard(selectedDashboardId.value);
  }
});

async function onDashboardChange() {
  if (selectedDashboardId.value) {
    await dashboardStore.fetchDashboard(selectedDashboardId.value);
  }
}

async function createDashboard() {
  if (!newDashboardName.value) return;
  await dashboardStore.createDashboard(newDashboardName.value);
  newDashboardName.value = '';
  showCreate.value = false;
  // Select the newly created dashboard
  // FIXME: This might not select the right one if there are race conditions
  await dashboardStore.fetchDashboards();
  if (dashboardStore.dashboards.length > 0) {
    selectedDashboardId.value = dashboardStore.dashboards[dashboardStore.dashboards.length - 1].id;
    await dashboardStore.fetchDashboard(selectedDashboardId.value);
  }
}

function editWidget(widget: any) {
  // TODO: Open widget editor modal
  console.log('Edit widget:', widget);
}

async function deleteWidget(widget: any) {
  if (!confirm(`¿Eliminar el widget "${widget.title}"?`)) return;
  await dashboardStore.deleteWidget(widget.id);
}
</script>

<style scoped>
.dashboard-view {
  padding: 1rem;
}

h1 {
  margin-bottom: 1.5rem;
  color: #1a1a2e;
}

.dashboard-header {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  align-items: center;
}

select {
  padding: 0.5rem 1rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.9rem;
}

.btn-create {
  padding: 0.5rem 1rem;
  background: #50c878;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.create-form {
  margin-bottom: 1rem;
  display: flex;
  gap: 8px;
}

.create-form input {
  flex: 1;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.create-form button {
  padding: 0.5rem 1rem;
  background: #4a90d9;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.loading {
  text-align: center;
  padding: 3rem;
  color: #999;
}

.empty {
  text-align: center;
  padding: 3rem;
  color: #999;
}
</style>
