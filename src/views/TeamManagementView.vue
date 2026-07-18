<template>
  <div class="team-management-view">
    <h1>Gestión de equipo</h1>
    
    <div class="layout">
      <div class="invite-section">
        <h2>Invitar miembro</h2>
        <InviteForm />
      </div>
      
      <div class="team-list">
        <h2>Miembros del equipo</h2>
        
        <div class="status-tabs">
          <button @click="filter = 'all'" :class="{ active: filter === 'all' }">Todos</button>
          <button @click="filter = 'active'" :class="{ active: filter === 'active' }">Activos</button>
          <button @click="filter = 'pending'" :class="{ active: filter === 'pending' }">Pendientes</button>
        </div>
        
        <div class="members-list">
          <div v-for="member in filteredMembers" :key="member.id" class="member-item">
            <div class="member-info">
              <div class="member-email">{{ member.email }}</div>
              <div class="member-meta">
                <RoleBadge :role="member.role" />
                <span class="status" :class="`status-${member.status}`">{{ member.status }}</span>
              </div>
            </div>
            <div class="member-actions" v-if="authStore.isAdmin">
              <select @change="updateRole(member, $event)" class="role-select">
                <option value="viewer" :selected="member.role === 'viewer'">Viewer</option>
                <option value="editor" :selected="member.role === 'editor'">Editor</option>
                <option value="admin" :selected="member.role === 'admin'">Admin</option>
              </select>
              <button @click="removeMember(member)" class="btn-remove">Eliminar</button>
            </div>
          </div>
          
          <div class="empty" v-if="filteredMembers.length === 0">
            No hay miembros en esta categoría.
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useTeamStore } from '@/stores/team';
import { useAuthStore } from '@/stores/auth';
import InviteForm from '@/components/InviteForm.vue';
import RoleBadge from '@/components/RoleBadge.vue';

const teamStore = useTeamStore();
const authStore = useAuthStore();

const filter = ref('all');

const filteredMembers = computed(() => {
  if (filter.value === 'active') return teamStore.activeMembers;
  if (filter.value === 'pending') return teamStore.pendingMembers;
  return teamStore.members;
});

onMounted(() => {
  teamStore.fetchMembers();
});

async function updateRole(member: any, event: Event) {
  const select = event.target as HTMLSelectElement;
  await teamStore.updateRole(member.id, select.value);
}

async function removeMember(member: any) {
  if (!confirm(`¿Eliminar a ${member.email} del equipo?`)) return;
  await teamStore.removeMember(member.id);
}
</script>

<style scoped>
.team-management-view {
  padding: 1rem;
}

h1 {
  color: #1a1a2e;
  margin-bottom: 1.5rem;
}

.layout {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 2rem;
}

h2 {
  font-size: 1.1rem;
  margin-bottom: 1rem;
  color: #1a1a2e;
}

.status-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 1rem;
}

.status-tabs button {
  padding: 4px 12px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.85rem;
}

.status-tabs button.active {
  background: #4a90d9;
  color: white;
  border-color: #4a90d9;
}

.members-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.member-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
}

.member-info {
  flex: 1;
}

.member-email {
  font-weight: 600;
  margin-bottom: 4px;
}

.member-meta {
  display: flex;
  gap: 8px;
  align-items: center;
}

.status {
  font-size: 0.75rem;
  padding: 2px 8px;
  border-radius: 10px;
  text-transform: uppercase;
  font-weight: 600;
}

.status-active {
  background: #e8f5e9;
  color: #50c878;
}

.status-pending {
  background: #fff3e0;
  color: #f5a623;
}

.status-removed {
  background: #fce4e4;
  color: #d9504a;
}

.member-actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

.role-select {
  padding: 4px 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.85rem;
}

.btn-remove {
  padding: 4px 12px;
  border: 1px solid #d9504a;
  color: #d9504a;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.85rem;
}

.empty {
  text-align: center;
  padding: 2rem;
  color: #999;
}
</style>
