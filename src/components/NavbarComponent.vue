<script setup>
import { useRouter } from "vue-router";
import { useGlobalStore } from "../stores/global";

const router = useRouter();
const { user } = useGlobalStore();

const handleLogout = () => {
  localStorage.removeItem("token");

  user.token = null;
  user.email = null;

  router.push("/login");
};
</script>

<template>
  <nav class="navbar navbar-expand-lg custom-navbar px-3">

    <!-- BRAND -->
    <div class="brand-wrapper">
      <img class="navbar-logo" src="/logo.png" alt="logo" />

      <router-link
        id="brand"
        class="navbar-brand no-active"
        to="/"
      >
        Fitness
      </router-link>
    </div>

    <!-- TOGGLER -->
    <button
      class="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
    >
      <span class="navbar-toggler-icon"></span>
    </button>

    <!-- LINKS -->
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav ms-auto nav-links">

        <!-- NOT LOGGED IN -->
        <template v-if="!user.token">
          <li class="nav-item">
            <router-link class="nav-link" to="/register">
              Register
            </router-link>
          </li>

          <li class="nav-item">
            <router-link class="nav-link" to="/login">
              Login
            </router-link>
          </li>
        </template>

        <!-- LOGGED IN -->
        <template v-else>
          <li class="nav-item">
            <router-link class="nav-link" to="/workouts">
              Workouts
            </router-link>
          </li>

          <li class="nav-item">
            <router-link class="nav-link" to="/addWorkout">
              Add Workout
            </router-link>
          </li>

          <li class="nav-item">
            <router-link class="nav-link" to="/profile">
              Profile
            </router-link>
          </li>

          <li class="nav-item">
            <button
              class="nav-link logout btn btn-link"
              @click="handleLogout"
            >
              Logout
            </button>
          </li>
        </template>

      </ul>
    </div>

  </nav>
</template>

<style>
.custom-navbar {
  background: rgba(5, 5, 5, 0.95);
  border-bottom: 1px solid rgba(255, 216, 77, 0.24);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
}

/* logo */
.navbar-logo {
  width: 40px;
  height: 40px;
  object-fit: cover;
  border-radius: 50%;
  border: 1px solid rgba(255, 216, 77, 0.75);
}

/* all nav links default */
.nav-link {
  color: #f7f2de !important;
  font-weight: 650;
}

.nav-link:hover {
  color: #ffd84d !important;
}

.navbar-brand {
  color: #ffd84d !important;
  font-weight: 900;
  letter-spacing: 0.02em;
}

.navbar-toggler {
  border-color: rgba(255, 216, 77, 0.45);
}

.navbar-toggler-icon {
  filter: invert(1) sepia(1) saturate(4) hue-rotate(358deg);
}

/* logout button */
.logout {
  color: yellow !important;
  text-decoration: none;
}

.logout:hover {
  color: #ffd84d !important;
}

/* optional brand spacing */
.brand-wrapper {
  display: flex;
  align-items: center;
  gap: 10px;
}
</style>
