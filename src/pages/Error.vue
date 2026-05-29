<template>
  <div class="container-fluid">
    <div class="row">
      <div class="col mt-5 pt-5 text-center mx-auto">
        <h1>404 Error</h1>
        <p>Page Not Found</p>
        <router-link class="btn btn-primary" :to="{ name: 'Workouts' }"
          >Back to Workout Page</router-link
        >
      </div>
    </div>
  </div>
</template>
