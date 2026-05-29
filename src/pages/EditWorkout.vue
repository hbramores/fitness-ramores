<template>
  <div class="container my-5 premium-panel workout-form-panel">
    <h1 class="text-center">Edit Workout</h1>

    <form @submit.prevent="handleUpdate">

      <div class="mb-3">
        <label class="form-label">Workout Name</label>
        <input
          type="text"
          class="form-control"
          v-model="name"
        />
      </div>

      <div class="mb-3">
        <label class="form-label">Duration</label>
        <input
          type="text"
          class="form-control"
          v-model="duration"
          placeholder="e.g. 30 mins"
        />
      </div>

      <button
        type="submit"
        class="btn btn-primary w-100"
        :disabled="!isEnabled"
      >
        Update Workout
      </button>

    </form>
  </div>
</template>

<script setup>
import { ref, watch, onBeforeMount } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Notyf } from "notyf";
import api from "../../api";
import { useGlobalStore } from "../stores/global";

const notyf = new Notyf();
const router = useRouter();
const route = useRoute();
const { user } = useGlobalStore();

const workoutId = route.params.id;

const name = ref("");
const duration = ref("");
const isEnabled = ref(false);

//
// FETCH WORKOUT
//
const fetchWorkout = async () => {
  try {
    const { data } = await api.get("/workouts/getMyWorkouts");

    const workout = data.workouts.find(
      (w) => w._id === workoutId
    );

    if (!workout) {
      notyf.error("Workout not found");
      router.push("/workouts");
      return;
    }

    name.value = workout.name;
    duration.value = workout.duration;

  } catch (error) {
    console.log("FETCH ERROR:", error);
    notyf.error("Failed to load workout");
  }
};

//
// UPDATE WORKOUT
//
const handleUpdate = async () => {
  try {
    const response = await api.patch(
      `/workouts/updateWorkout/${workoutId}`,
      {
        name: name.value,
        duration: duration.value
      }
    );

    if (response.status === 200) {
      notyf.success("Workout updated successfully");
      router.push("/workouts");
    } else {
      notyf.error(response.data?.message || "Update failed");
    }

  } catch (error) {
    console.log("UPDATE ERROR:", error.response?.data || error);
    notyf.error("Error updating workout");
  }
};

//
// ENABLE BUTTON
//
watch([name, duration], () => {
  isEnabled.value =
    name.value.trim() !== "" &&
    duration.value.trim() !== "";
});

//
// AUTH CHECK + LOAD
//
onBeforeMount(() => {
  if (!user.token) {
    router.push("/login");
    return;
  }

  fetchWorkout();
});
</script>

<style>
.workout-form-panel {
  max-width: 500px;
  padding: 32px;
  border-radius: 8px;
}
</style>
