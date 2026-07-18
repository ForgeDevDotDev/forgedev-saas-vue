<template>
  <span class="role-badge" :class="roleClass">
    {{ roleLabel }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  role: string;
}>();

const roleClass = computed(() => {
  switch (props.role) {
    case 'admin': return 'role-admin';
    case 'editor': return 'role-editor';
    case 'viewer': return 'role-viewer';
    default: return 'role-viewer';
  }
});

const roleLabel = computed(() => {
  switch (props.role) {
    case 'admin': return 'Admin';
    case 'editor': return 'Editor';
    case 'viewer': return 'Viewer';
    default: return props.role;
  }
});
</script>

<style scoped>
.role-badge {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}

.role-admin {
  background: #fce4e4;
  color: #d9504a;
}

.role-editor {
  background: #fff3e0;
  color: #f5a623;
}

.role-viewer {
  background: #e8f5e9;
  color: #50c878;
}
</style>
