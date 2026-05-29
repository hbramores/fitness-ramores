<template>
    <div class="container my-5 premium-panel workout-form-panel">
        <h1 class="text-center">Add New Workout</h1>

        <form v-on:submit.prevent="handleSubmit">

            <div class="mb-3">
                <label for="workoutNameInput" class="form-label">Workout Name</label>
                <input type="text" class="form-control" id="workoutNameInput" v-model="name" />
            </div>

            <div class="mb-3">
                <label for="workoutDuration" class="form-label">Duration</label>
                <input
                    type="text"
                    class="form-control"
                    id="workoutDuration"
                    v-model="duration"
                    placeholder="e.g. 30 mins"
                />
            </div>

            <button type="submit" class="btn btn-primary w-100" v-if="isEnabled">
                Add Workout
            </button>

            <button type="button" class="btn btn-secondary w-100" disabled v-else>
                Add Workout
            </button>

        </form>
    </div>
</template>

<script setup>
import { ref, onBeforeMount, watch } from "vue";
import { Notyf } from "notyf";
import { useRouter } from "vue-router";
import { useGlobalStore } from "../stores/global";
import api from "../../api";

const notyf = new Notyf();
const router = useRouter();
const { user } = useGlobalStore();

const name = ref("");
const duration = ref("");
const isEnabled = ref(false);

async function handleSubmit() {

    if (!isEnabled.value) return;

    const workout = {
        name: name.value,
        duration: duration.value
    };

    try {
        const response = await api.post("/workouts/addWorkout", workout);

        if (response.status === 201) {
            notyf.success(response.data.message || "Workout added successfully");

            name.value = "";
            duration.value = "";

            router.push({ path: "/workouts" });
        } else {
            notyf.error(response.data.message || "Failed to add workout");
        }

    } catch (error) {
        console.log("ADD WORKOUT ERROR:", error.response?.data);

        const msg =
            error.response?.data?.message ||
            error.response?.data?.error ||
            "Error adding workout.";

        notyf.error(msg);
    }
}

watch([name, duration], () => {
    isEnabled.value =
        name.value.trim() !== "" &&
        duration.value.trim() !== "";
});

onBeforeMount(() => {
    if (!user.token) {
        router.push({ path: "/login" });
    }
});
</script>

<style>
.product-form-preview {
    width: 100%;
    max-height: 220px;
    object-fit: cover;
    border-radius: 12px;
    border: 2px solid #ffdce8;
}

.workout-form-panel {
    max-width: 500px;
    padding: 32px;
    border-radius: 8px;
}
</style>
