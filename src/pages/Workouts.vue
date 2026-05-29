<script setup>
import { ref, onBeforeMount } from "vue";
import api from "../../api.js";
import { useRouter } from "vue-router";
import { useGlobalStore } from "../stores/global.js";

import WorkoutCardComponent from "../components/WorkoutCardComponent.vue";

const router = useRouter();
const { user } = useGlobalStore();

const workouts = ref([]);
const isLoading = ref(false);

const fetchWorkouts = async () => {
  isLoading.value = true;

  try {
    const res = await api.get("/workouts/getMyWorkouts");

    console.log("RAW RESPONSE:", res);
    console.log("DATA:", res.data);

    workouts.value = Array.isArray(res.data) ? res.data : (res.data.workouts || []);

  } catch (error) {
    console.log("FETCH ERROR:", error?.response?.data || error);
    workouts.value = [];

  } finally {
    isLoading.value = false;
  }
};

onBeforeMount(() => {
  if (!user.token) {
    router.push("/login"); // better than window.location
    return;
  }

  fetchWorkouts();
});
</script>

<template>
  <div class="page-wrapper mb-5">

    <div v-if="isLoading" class="loading-text">
      Loading workouts...
    </div>


    <div v-else>

      <div v-if="workouts.length === 0" class="empty-state">
        No workouts found.
      </div>

      <div v-else class="row">
        <WorkoutCardComponent
          v-for="workout in workouts"
          :key="workout._id"
          :workoutData="workout"
        />
      </div>

    </div>

  </div>
</template>
