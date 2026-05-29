<script setup>
import { ref, computed, onBeforeMount } from 'vue';
import { Notyf } from 'notyf';
import { useRouter } from 'vue-router';
import { useGlobalStore } from '../stores/global';
import api from '../../api';

const notyf = new Notyf();
const router = useRouter();
const { getUserDetails, user } = useGlobalStore();

const email = ref("");
const password = ref("");
const isLoading = ref(false);

const isEnabled = computed(() => {
  return (
    email.value.trim() !== "" &&
    password.value.trim() !== ""
  );
});

async function handleSubmit() {
  if (!isEnabled.value || isLoading.value) return;

  isLoading.value = true;

  try {
    const res = await api.post('/users/login', {
      email: email.value,
      password: password.value
    });

    const token = res.data?.access || res.data?.token;

    if (token) {
      notyf.success("Login Successful");

      localStorage.setItem("token", token);

      await getUserDetails(token);

      email.value = "";
      password.value = "";

      router.push({ path: '/workouts' });
    } else {
      notyf.error("Invalid login response from server");
    }

  } catch (e) {
    console.log("LOGIN ERROR:", e.response?.data);

    const msg =
      e.response?.data?.message ||
      e.response?.data?.error ||
      "Login Failed. Please contact administrator.";

    notyf.error(msg);

  } finally {
    isLoading.value = false;
  }
}

onBeforeMount(() => {
  if (user.token) {
    router.push({ path: '/workouts' });
  }
});
</script>

<template>
  <div class="login-page">

    <div class="login-card">

      <form @submit.prevent="handleSubmit">

        <h1 class="login-title">Login</h1>

        <div class="mb-3">
          <label class="form-label">Email address</label>
          <input
            type="text"
            class="form-control"
            placeholder="Enter email"
            v-model="email"
          />
        </div>

        <div class="mb-3">
          <label class="form-label">Password</label>
          <input
            type="password"
            class="form-control"
            placeholder="Password"
            v-model="password"
          />
        </div>

        <button
          type="submit"
          class="btn btn-pink w-100"
          :disabled="!isEnabled || isLoading"
        >
          <span v-if="!isLoading">Login</span>
          <span v-else>Logging in...</span>
        </button>

      </form>

    </div>

  </div>
</template>

<style>
.login-page {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #0f0f10, #1a1a1d);
  padding: 20px;
}

/* CARD */
.login-card {
  width: 100%;
  max-width: 360px;
  background: rgba(25, 25, 28, 0.92);
  padding: 32px;
  border-radius: 18px;
  border: 1px solid rgba(255, 215, 0, 0.25);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
}

.login-card:hover {
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.75);
  border: 1px solid rgba(255, 215, 0, 0.4);
}

/* TITLE */
.login-title {
  text-align: center;
  color: #ffd84d;
  font-weight: 800;
  margin-bottom: 25px;
  letter-spacing: 1px;
}

/* LABELS */
.form-label {
  color: #f1f1f1;
  font-weight: 500;
}

/* INPUTS */
.form-control {
  background-color: #111113;
  border: 1px solid #333;
  color: #fff;
  border-radius: 10px;
  transition: all 0.2s ease;
}

.form-control::placeholder {
  color: #888;
}

.form-control:focus {
  background-color: #151518;
  border-color: #ffd84d;
  box-shadow: 0 0 0 0.2rem rgba(255, 216, 77, 0.2);
  color: #fff;
}

/* BUTTON (YELLOW THEME) */
.btn-pink {
  background-color: #ffd84d;
  color: #111;
  border: 1px solid #ffd84d;
  font-weight: 700;
  border-radius: 12px;
  padding: 10px;
  transition: all 0.25s ease;
  box-shadow: 0 6px 15px rgba(255, 216, 77, 0.15);
}

.btn-pink:hover {
  background-color: #111;
  color: #ffd84d;
  border: 1px solid #ffd84d;
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(255, 216, 77, 0.25);
}

.btn-pink:disabled {
  background-color: #2a2a2a;
  color: #777;
  border: 1px solid #333;
  cursor: not-allowed;
  box-shadow: none;
  transform: none;
}
</style>
