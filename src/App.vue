<template>
  <div id="app">
    <nav class="navbar" v-if="!isLoginPage">
      <div class="nav-brand">
        <router-link to="/dashboard">ForgeDev Analytics</router-link>
      </div>
      <div class="nav-links">
        <router-link to="/dashboard">Dashboard</router-link>
        <router-link to="/analytics">Analytics</router-link>
        <router-link to="/team">Equipo</router-link>
        <router-link to="/users" v-if="authStore.isAdmin">Usuarios</router-link>
        <router-link to="/settings">Configuración</router-link>
      </div>
      <div class="nav-user" v-if="authStore.user">
        <span class="user-name">{{ authStore.user.name }}</span>
        <button @click="logout" class="btn-logout">Salir</button>
      </div>
    </nav>
    <main class="container">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();

const isLoginPage = computed(() => route.name === 'login');

onMounted(async () => {
  if (authStore.token && !authStore.user) {
    await authStore.fetchMe();
  }
});

function logout() {
  authStore.logout();
  router.push('/login');
}
</script>
