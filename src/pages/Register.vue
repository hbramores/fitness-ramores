<script setup>
    import { computed, ref, onBeforeMount } from 'vue';
    import { Notyf } from 'notyf';
    import { useRouter } from 'vue-router';
    import { useGlobalStore } from '../stores/global.js';
    import api from '../../api.js';

    const email = ref("");
    const password = ref("");

    const notyf = new Notyf();

    const router = useRouter()

    const { user } = useGlobalStore();

    const isEnabled = computed(() => {
        return (
            email.value.trim() !== "" &&
            password.value.trim() !== ""
        );
    });

    async function handleSubmit(){
       
        try {
            let response = await api.post('/users/register', {
                email: email.value,
                password: password.value
            })

            if(response.status === 201) {

                notyf.success(response.data.message);

                email.value = "";
                password.value = "";

                router.push({path: '/login'})

            } else {
                notyf.error("Registration Failed. Please contact administrator.");
            }

        } catch (e) {

          notyf.error(
            e.response?.data?.message ||
            e.response?.data?.error ||
            "Backend error (check console)"
          );
        }
    }

    onBeforeMount(() => {
        if(user.token){
            router.push({path: '/workouts'})
        }
    })
</script>

<template>
  <div class="auth-page ">

    <div class="auth-card">

      <form @submit.prevent="handleSubmit">

        <h1 class="auth-title">Register</h1>

        <div class="mb-3">
          <label class="form-label">Email</label>
          <input type="email" class="form-control" v-model="email" />
        </div>

        <div class="col mb-3">
          <label class="form-label">Password</label>
          <input type="password" class="form-control" v-model="password" />
        </div>

        <button
          type="submit"
          class="btn btn-yellow w-100"
          :disabled="!isEnabled"
        >
          Submit
        </button>

      </form>

    </div>

  </div>
</template>

<style>
.auth-page {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #0f0f10, #1a1a1d);
  padding: 20px;
}

/* CARD */
.auth-card {
  width: 100%;
  max-width: 500px;
  background: rgba(25, 25, 28, 0.92);
  padding: 32px;
  border-radius: 18px;
  border: 1px solid rgba(255, 215, 0, 0.25);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(10px);
}

/* TITLE */
.auth-title {
  text-align: center;
  color: #ffd84d;
  font-weight: 800;
  margin-bottom: 20px;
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

.form-control:focus {
  background-color: #151518;
  border-color: #ffd84d;
  box-shadow: 0 0 0 0.2rem rgba(255, 216, 77, 0.2);
  color: #fff;
}

/* BUTTON */
/* BUTTON */
.btn-yellow {
  background-color: #ffd84d;
  color: #111;
  border: 1px solid #ffd84d;
  font-weight: 700;
  border-radius: 12px;
  padding: 10px;
  transition: all 0.25s ease;
  box-shadow: 0 6px 15px rgba(255, 216, 77, 0.15);
}

.btn-yellow:hover {
  background-color: #111;
  color: #ffd84d;
  border: 1px solid #ffd84d;
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(255, 216, 77, 0.25);
}

.btn-yellow:disabled {
  background-color: #2a2a2a;
  color: #777;
  border: 1px solid #333;
  cursor: not-allowed;
  box-shadow: none;
  transform: none;
}

/* ERROR TEXT */
.error-text {
  color: #ffcc00;
  font-size: 0.9rem;
  margin-bottom: 10px;
}
</style>