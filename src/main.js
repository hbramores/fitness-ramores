import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import "notyf/notyf.min.css";
import "./style.css";

import { createApp } from 'vue';
import { createPinia } from "pinia";
import App from './App.vue';

import RegisterPage from "./pages/Register.vue";
import LoginPage from "./pages/Login.vue";
import Workouts from "./pages/Workouts.vue";
import AddWorkout from "./pages/AddWorkout.vue";
import EditWorkout from "./pages/EditWorkout.vue";
import ErrorPage from "./pages/Error.vue";
import Profile from "./pages/Profile.vue";


import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(),
    routes: [

        // DEFAULT ROUTE
        {
            path: "/",
            redirect: "/login"
        },

        {
            path: "/register",
            name: "Register",
            component: RegisterPage,
        },
        {
            path: "/login",
            name: "Login",
            component: LoginPage,
        },
        {
            path: "/workouts",
            name: "Workouts",
            component: Workouts,
        },
        {
            path: "/addWorkout",
            name: "AddWorkout",
            component: AddWorkout,
        },
        {
          path: "/profile",
          alias: "/users/details",
          name: "Profile",
          component:Profile
        },
        {
            path: "/updateWorkout/:id",
            name: "EditWorkout",
            component: EditWorkout,
        },
        {
            path: "/:catchAll(.*)",
            component: ErrorPage,
        }
    ]
});

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.mount("#app");
