<template>
  <form @submit.prevent="handleSubmit" class="settings-form">
    <!-- FIXME: This component uses inline styles in some places — should use scoped CSS -->
    <div class="form-group">
      <label for="theme">Tema</label>
      <select id="theme" v-model="form.theme">
        <option value="light">Claro</option>
        <option value="dark">Oscuro</option>
      </select>
    </div>
    
    <div class="form-group">
      <label for="language">Idioma</label>
      <select id="language" v-model="form.language">
        <option value="es">Español</option>
        <option value="en">English</option>
        <option value="ca">Català</option>
      </select>
    </div>
    
    <div class="form-group">
      <label for="timezone">Zona horaria</label>
      <select id="timezone" v-model="form.timezone">
        <option value="Europe/Madrid">Europe/Madrid</option>
        <option value="Europe/London">Europe/London</option>
        <option value="America/New_York">America/New_York</option>
      </select>
    </div>
    
    <div class="form-group">
      <label for="exportFormat">Formato de exportación</label>
      <select id="exportFormat" v-model="form.exportFormat">
        <option value="csv">CSV</option>
        <option value="xlsx">Excel (XLSX)</option>
        <option value="json">JSON</option>
      </select>
    </div>
    
    <div class="form-group">
      <label for="retentionDays">Días de retención de datos</label>
      <input id="retentionDays" v-model.number="form.retentionDays" type="number" min="1" max="365" />
    </div>
    
    <div class="form-group checkbox">
      <label>
        <input type="checkbox" v-model="form.notificationsEnabled" />
        Notificaciones habilitadas
      </label>
    </div>
    
    <button type="submit" :disabled="loading">
      {{ loading ? 'Guardando...' : 'Guardar cambios' }}
    </button>
  </form>
</template>

<script setup lang="ts">
import { reactive, watch, ref } from 'vue';

interface SettingsData {
  theme: string;
  language: string;
  timezone: string;
  notificationsEnabled: boolean;
  exportFormat: string;
  retentionDays: number;
}

const props = defineProps<{
  settings: SettingsData | null;
  loading?: boolean;
}>();

const emit = defineEmits(['submit']);

const form = reactive<SettingsData>({
  theme: 'light',
  language: 'es',
  timezone: 'Europe/Madrid',
  notificationsEnabled: true,
  exportFormat: 'csv',
  retentionDays: 90,
});

// TODO: Implement dark mode — changing theme should actually apply styles
// Currently the theme setting is saved but not applied
watch(() => props.settings, (newSettings) => {
  if (newSettings) {
    Object.assign(form, newSettings);
  }
}, { immediate: true });

const loading = ref(false);

function handleSubmit() {
  loading.value = true;
  emit('submit', { ...form });
  // FIXME: loading state is never cleared here — parent should control it
  setTimeout(() => { loading.value = false; }, 1000);
}
</script>

<style scoped>
.settings-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  max-width: 500px;
  padding: 2rem;
  background: #fff;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.form-group.checkbox {
  flex-direction: row;
  align-items: center;
  gap: 8px;
}

label {
  font-size: 0.85rem;
  font-weight: 600;
  color: #555;
}

input, select {
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.9rem;
}

button {
  padding: 0.7rem 1.5rem;
  background: #4a90d9;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.95rem;
}

button:disabled {
  opacity: 0.6;
}
</style>
