<script setup>
import { useRouter } from "vue-router";
import api from "../../api";

const router = useRouter();

const props = defineProps({
  workoutData: {
    type: Object,
    required: true
  }
});

//
// EDIT
//
const handleEdit = () => {
  router.push(`/updateWorkout/${props.workoutData._id}`);
};

//
// TOGGLE STATUS (Complete ↔ Incomplete)
//
const handleToggleStatus = async () => {
  try {
    await api.patch(
      `/workouts/completeWorkoutStatus/${props.workoutData._id}`
    );

    // update UI instantly without reload
    props.workoutData.status =
      props.workoutData.status === "Completed"
        ? "Pending"
        : "Completed";

  } catch (error) {
    console.error(error);
  }
};

//
// DELETE
//
const handleDelete = async () => {
  const confirmDelete = confirm("Are you sure you want to delete this workout?");
  if (!confirmDelete) return;

  try {
    await api.delete(
      `/workouts/deleteWorkout/${props.workoutData._id}`
    );

    window.location.reload();
  } catch (error) {
    console.error(error);
  }
};
</script>

<template>
  <div class="col-12 col-md-6 col-lg-4 my-3">
    <div class="card workout-card h-100">

      <div class="card-body d-flex flex-column">

        <h5 id="workout-card-name" class="card-title">
          {{ workoutData.name }}
        </h5>

        <h6 class="label">Duration:</h6>
        <p class="text-muted">
          {{ workoutData.duration }}
        </p>

        <h6 class="label">Status:</h6>
        <p class="status">
          {{ workoutData.status || "Pending" }}
        </p>

        <h6 class="label">Date Added:</h6>
        <p class="text-muted">
          {{ new Date(workoutData.dateAdded).toLocaleDateString() }}
        </p>

        <!-- ACTIONS -->
        <div class="mt-auto d-flex gap-2 flex-wrap">

          <!-- EDIT -->
          <button
            class="btn btn-warning w-100"
            @click="handleEdit"
          >
            Edit
          </button>

          <!-- TOGGLE STATUS -->
          <button
            class="w-100"
            @click="handleToggleStatus"
            :class="workoutData.status === 'Completed'
              ? 'btn btn-secondary'
              : 'btn btn-success'"
          >
            {{
              workoutData.status === "Completed"
                ? "Mark Incomplete"
                : "Mark Completed"
            }}
          </button>

          <!-- DELETE -->
          <button
            class="btn btn-danger w-100"
            @click="handleDelete"
          >
            Delete
          </button>

        </div>

      </div>
    </div>
  </div>
</template>

<style>
.workout-card {
  border-radius: 8px;
}

.status {
  color: #fff8df;
  font-weight: 800;
}
</style>
