<template>
  <div class="login-view">
    <div class="login-card">
      <h1>ForgeDev Analytics</h1>
      <p class="subtitle">Plataforma de análisis de RRHH</p>
      
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="email">Email</label>
          <input id="email" v-model="email" type="email" placeholder="tu@empresa.com" required />
        </div>
        
        <div class="form-group">
          <label for="password">Contraseña</label>
          <input id="password" v-model="password" type="password" placeholder="••••••••" required />
        </div>
        
        <button type="submit" :disabled="authStore.loading">
          {{ authStore.loading ? 'Iniciando...' : 'Iniciar sesión' }}
        </button>
        
        <p class="error" v-if="authStore.error">{{ authStore.error }}</p>
      </form>
      
      <p class="hint">
        ¿No tienes cuenta?
        <a href="#" @click.prevent="showRegister = true">Regístrate</a>
      </p>
      
      <!-- Register form (simplified) -->
      <div class="register-form" v-if="showRegister">
        <h2>Crear cuenta</h2>
        <form @submit.prevent="handleRegister">
          <input v-model="regName" placeholder="Nombre" required />
          <input v-model="regEmail" type="email" placeholder="Email" required />
          <input v-model="regPassword" type="password" placeholder="Contraseña" required />
          <input v-model="regTenant" placeholder="Nombre de empresa" />
          <button type="submit" :disabled="authStore.loading">Registrarse</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const email = ref('admin@recursoshr.com');
const password = ref('admin123');
const showRegister = ref(false);
const regName = ref('');
const regEmail = ref('');
const regPassword = ref('');
const regTenant = ref('');

async function handleLogin() {
  try {
    await authStore.login(email.value, password.value);
    router.push('/dashboard');
  } catch (err) {
    // Error is shown from store
  }
}

async function handleRegister() {
  try {
    await authStore.register(regEmail.value, regPassword.value, regName.value, regTenant.value);
    router.push('/dashboard');
  } catch (err) {
    // Error shown from store
  }
}
</script>

<style scoped>
.login-view {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #1a1a2e;
}

.login-card {
  background: #fff;
  padding: 2.5rem;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
}

h1 {
  text-align: center;
  color: #1a1a2e;
  margin-bottom: 0.25rem;
}

.subtitle {
  text-align: center;
  color: #888;
  font-size: 0.9rem;
  margin-bottom: 2rem;
}

.form-group {
  margin-bottom: 1rem;
}

label {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  color: #555;
  margin-bottom: 4px;
}

input {
  width: 100%;
  padding: 0.7rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 0.9rem;
}

button {
  width: 100%;
  padding: 0.8rem;
  background: #4a90d9;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
}

button:disabled {
  opacity: 0.6;
}

.error {
  color: #d9504a;
  font-size: 0.85rem;
  text-align: center;
  margin-top: 0.5rem;
}

.hint {
  text-align: center;
  margin-top: 1.5rem;
  font-size: 0.85rem;
  color: #888;
}

.register-form {
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid #eee;
}

.register-form input {
  margin-bottom: 8px;
}

.register-form button {
  margin-top: 8px;
}
</style>
