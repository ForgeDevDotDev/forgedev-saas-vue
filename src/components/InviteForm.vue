<template>
  <form @submit.prevent="handleSubmit" class="invite-form">
    <div class="form-group">
      <label for="email">Email del invitado</label>
      <input
        id="email"
        v-model="email"
        type="email"
        placeholder="correo@empresa.com"
        required
      />
    </div>
    
    <div class="form-group">
      <label for="role">Rol</label>
      <select id="role" v-model="role">
        <option value="viewer">Viewer (solo lectura)</option>
        <option value="editor">Editor</option>
        <option value="admin">Admin</option>
      </select>
    </div>
    
    <button type="submit" :disabled="loading">
      {{ loading ? 'Enviando...' : 'Invitar' }}
    </button>
    
    <p class="error" v-if="error">{{ error }}</p>
    <p class="success" v-if="success">{{ success }}</p>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useTeamStore } from '@/stores/team';

const teamStore = useTeamStore();

const email = ref('');
const role = ref('viewer');
const loading = ref(false);
const error = ref('');
const success = ref('');

async function handleSubmit() {
  loading.value = true;
  error.value = '';
  success.value = '';
  
  try {
    await teamStore.invite(email.value, role.value);
    success.value = `Invitación enviada a ${email.value}`;
    email.value = '';
  } catch (err: any) {
    error.value = err.response?.data?.error || 'Error al invitar';
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.invite-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 400px;
  padding: 1.5rem;
  background: #fff;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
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
  padding: 0.6rem 1.2rem;
  background: #4a90d9;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error {
  color: #d9504a;
  font-size: 0.85rem;
}

.success {
  color: #50c878;
  font-size: 0.85rem;
}
</style>
