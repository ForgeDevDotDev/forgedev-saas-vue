<template>
  <div class="user-list">
    <div v-for="user in users" :key="user.id" class="user-item">
      <div class="user-info">
        <div class="user-avatar">{{ getInitials(user.name) }}</div>
        <div>
          <div class="user-name">{{ user.name }}</div>
          <div class="user-email">{{ user.email }}</div>
        </div>
      </div>
      <div class="user-meta">
        <RoleBadge :role="getUserRole(user)" />
        <span class="user-date">Desde {{ formatDate(user.createdAt) }}</span>
      </div>
      <div class="user-actions" v-if="canManage">
        <button @click="$emit('edit', user)" class="btn-edit">Editar</button>
        <button @click="$emit('delete', user)" class="btn-delete">Eliminar</button>
      </div>
    </div>
    
    <div class="empty" v-if="users.length === 0">
      No hay usuarios para mostrar.
    </div>
  </div>
</template>

<script setup lang="ts">
import RoleBadge from './RoleBadge.vue';

interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  userRoles?: any[];
}

defineProps<{
  users: User[];
  canManage?: boolean;
}>();

defineEmits(['edit', 'delete']);

function getInitials(name: string): string {
  return name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
}

function getUserRole(user: User): string {
  // TODO: Handle multiple roles
  return user.userRoles?.[0]?.role?.name || 'viewer';
}

// FIXME: Inconsistent date formatting — this uses toLocaleDateString
// but other places use manual formatting
function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
  });
}
</script>

<style scoped>
.user-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.user-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: 1;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #4a90d9;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 0.85rem;
}

.user-name {
  font-weight: 600;
  font-size: 0.95rem;
}

.user-email {
  font-size: 0.85rem;
  color: #777;
}

.user-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.user-date {
  font-size: 0.75rem;
  color: #999;
}

.user-actions {
  display: flex;
  gap: 8px;
}

.btn-edit, .btn-delete {
  padding: 4px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  background: white;
  cursor: pointer;
  font-size: 0.8rem;
}

.btn-delete {
  color: #d9504a;
}

.empty {
  text-align: center;
  padding: 2rem;
  color: #999;
}
</style>
