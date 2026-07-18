<template>
  <div class="user-management-view">
    <h1>Gestión de usuarios</h1>
    <p class="subtitle">Administra los usuarios de tu organización</p>
    
    <div class="actions">
      <button @click="showCreate = !showCreate" class="btn-primary">
        + Nuevo usuario
      </button>
    </div>
    
    <div class="create-form" v-if="showCreate">
      <h2>Crear usuario</h2>
      <form @submit.prevent="createUser">
        <input v-model="newUser.name" placeholder="Nombre completo" required />
        <input v-model="newUser.email" type="email" placeholder="Email" required />
        <input v-model="newUser.password" type="password" placeholder="Contraseña" required />
        <select v-model="newUser.roleName">
          <option value="viewer">Viewer</option>
          <option value="editor">Editor</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit" :disabled="loading">Crear usuario</button>
      </form>
    </div>
    
    <UserList
      :users="users"
      :can-manage="true"
      @edit="editUser"
      @delete="deleteUser"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { userApi } from '@/api';
import UserList from '@/components/UserList.vue';

const users = ref<any[]>([]);
const loading = ref(false);
const showCreate = ref(false);

const newUser = ref({
  name: '',
  email: '',
  password: '',
  roleName: 'viewer',
});

onMounted(async () => {
  await fetchUsers();
});

async function fetchUsers() {
  loading.value = true;
  try {
    const res = await userApi.list();
    users.value = res.data.data;
  } catch (err) {
    console.error('Failed to fetch users');
  } finally {
    loading.value = false;
  }
}

async function createUser() {
  try {
    await userApi.create(newUser.value);
    newUser.value = { name: '', email: '', password: '', roleName: 'viewer' };
    showCreate.value = false;
    await fetchUsers();
  } catch (err) {
    console.error('Failed to create user');
  }
}

async function editUser(user: any) {
  // TODO: Open edit modal
  const newName = prompt('Nuevo nombre:', user.name);
  if (newName && newName !== user.name) {
    await userApi.update(user.id, { name: newName });
    await fetchUsers();
  }
}

async function deleteUser(user: any) {
  if (!confirm(`¿Eliminar al usuario ${user.name}?`)) return;
  try {
    await userApi.delete(user.id);
    await fetchUsers();
  } catch (err) {
    console.error('Failed to delete user');
  }
}
</script>

<style scoped>
.user-management-view {
  padding: 1rem;
}

h1 {
  color: #1a1a2e;
}

.subtitle {
  color: #777;
  margin-bottom: 1.5rem;
}

.actions {
  margin-bottom: 1.5rem;
}

.btn-primary {
  padding: 0.6rem 1.2rem;
  background: #50c878;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.create-form {
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
}

.create-form h2 {
  font-size: 1.1rem;
  margin-bottom: 1rem;
}

.create-form form {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.create-form input, .create-form select {
  flex: 1;
  min-width: 150px;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.create-form button {
  padding: 0.5rem 1.5rem;
  background: #4a90d9;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>
