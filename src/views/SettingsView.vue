<template>
  <div class="settings-view">
    <h1>Configuración</h1>
    
    <!-- BUG: This view bypasses auth check
         The router doesn't have meta.requiresAuth for this route
         So it's accessible without login -->
    <div class="settings-layout">
      <div class="settings-section">
        <h2>Preferencias</h2>
        <SettingsForm
          :settings="settingsStore.settings"
          :loading="settingsStore.loading"
          @submit="updateSettings"
        />
      </div>
      
      <div class="settings-info">
        <h2>Información del tenant</h2>
        <div class="info-card" v-if="tenantInfo">
          <div class="info-row">
            <span>Nombre:</span>
            <strong>{{ tenantInfo.name }}</strong>
          </div>
          <div class="info-row">
            <span>Plan:</span>
            <strong>{{ tenantInfo.plan }}</strong>
          </div>
          <!-- TODO: Show more tenant info -->
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useSettingsStore } from '@/stores/settings';
import { useAuthStore } from '@/stores/auth';
import { tenantApi } from '@/api';
import SettingsForm from '@/components/SettingsForm.vue';

const settingsStore = useSettingsStore();
const authStore = useAuthStore();

const tenantInfo = ref<any>(null);

onMounted(async () => {
  // FIXME: No check if user is authenticated before fetching
  await settingsStore.fetchSettings();
  
  try {
    const res = await tenantApi.get();
    tenantInfo.value = res.data.data;
  } catch (err) {
    console.error('Failed to fetch tenant info');
  }
});

async function updateSettings(data: any) {
  try {
    await settingsStore.updateSettings(data);
    // TODO: Show success toast notification
    console.log('Settings updated');
  } catch (err) {
    // TODO: Show error toast
    console.error('Failed to update settings');
  }
}
</script>

<style scoped>
.settings-view {
  padding: 1rem;
}

h1 {
  color: #1a1a2e;
  margin-bottom: 1.5rem;
}

.settings-layout {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
}

h2 {
  font-size: 1.1rem;
  margin-bottom: 1rem;
  color: #1a1a2e;
}

.info-card {
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 1.5rem;
}

.info-row {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid #f0f0f0;
}

.info-row:last-child {
  border-bottom: none;
}

.info-row span {
  color: #777;
}

.info-row strong {
  color: #333;
}
</style>
