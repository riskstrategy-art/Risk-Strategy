<template>
  <div class="auth-container">
    <div v-if="user">
      <p>Welcome, {{ user.email }}!</p>
      <button @click="handle_logout">Logout</button>
    </div>
    <div v-else>
      <div class="form-container">
        <input type="email" v-model="email" placeholder="Email" />
        <input type="password" v-model="password" placeholder="Password" />
        <button @click="handle_login">Login</button>
        <button @click="handle_register">Register</button>
        <p v-if="error_message">{{ error_message }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { 
    on_auth_state_changed, 
    register_user, 
    login_user, 
    logout_user 
} from '../firebase/auth';

const user = ref(null);
const email = ref('');
const password = ref('');
const error_message = ref('');

onMounted(() => {
    on_auth_state_changed(auth_user => {
        user.value = auth_user;
    });
});

const handle_login = async () => {
    const { success, error } = await login_user(email.value, password.value);
    if (!success) {
        error_message.value = error;
    }
};

const handle_register = async () => {
    const { success, error } = await register_user(email.value, password.value);
    if (!success) {
        error_message.value = error;
    }
};

const handle_logout = async () => {
    const { success, error } = await logout_user();
    if (!success) {
        error_message.value = error;
    }
};
</script>

<style scoped>
.auth-container {
    padding: 1rem;
    text-align: center;
}
.form-container {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    max-width: 300px;
    margin: auto;
}
</style>
