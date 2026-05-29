<template>
  <div class="container my-5" style="max-width: 600px">

    <h1 class="text-center mb-4">My Profile</h1>

    <div v-if="isLoading">
      Loading profile...
    </div>

    <div v-else class="card p-4">

      <h5>Email:</h5>
      <p class="text-muted">{{ userDetails.email }}</p>

      <h5>Completed Workouts:</h5>
      <p class="text-muted">{{ completedCount }}</p>

    </div>

  </div>
</template>

<script setup>

import { ref, onBeforeMount } from "vue";
import { Notyf } from "notyf";
import api from "../../api";
import { useRouter } from "vue-router";
import { useGlobalStore } from "../stores/global";

const notyf = new Notyf();
const router = useRouter();
const { user } = useGlobalStore();

const userDetails = ref({});
const completedCount = ref(0);
const isLoading = ref(false);

const getWorkoutsFromResponse = (data) => {
  if (Array.isArray(data)) return data;
  return data?.workouts || [];
};

const isCompletedWorkout = (workout) => {
  return (
    workout?.status?.toLowerCase?.() === "completed" ||
    workout?.isCompleted === true ||
    workout?.completed === true
  );
};

const fetchProfile = async () => {
  isLoading.value = true;

  try {
    const [profileRes, workoutsRes] = await Promise.all([
      api.get("/users/details"),
      api.get("/workouts/getMyWorkouts")
    ]);

    userDetails.value = profileRes.data.user || profileRes.data;

    const workouts = getWorkoutsFromResponse(workoutsRes.data);
    completedCount.value = workouts.filter(isCompletedWorkout).length;

  } catch (error) {
    console.error("PROFILE ERROR:", error.response?.data || error);

    userDetails.value = {};
    notyf.error("Failed to load profile");

  } finally {
    isLoading.value = false;
  }
};

onBeforeMount(() => {
  if (!user.token) {
    router.push("/login");
    return;
  }

  fetchProfile();
});
</script>
