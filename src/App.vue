<script>
import NavbarComponent from './components/NavbarComponent.vue';
import { useGlobalStore } from './stores/global.js';
import { onBeforeMount } from 'vue';

export default {
  components: {
    NavbarComponent
  },
  setup() {

    const { getUserDetails } = useGlobalStore();

    onBeforeMount(() => {
      const token = localStorage.getItem("token");

      if (token) {
        getUserDetails(token);
      }
    });

    return {};
  }
}
</script>

<template>
  <div class="app-shell">
    <NavbarComponent />
    <router-view />
  </div>
</template>

<style>
html,
body,
#app,
.app-shell {
  max-width: 100%;
  overflow-x: hidden;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

img,
table {
  max-width: 100%;
}

.page-wrapper {
  width: min(100% - 24px, 1180px);
  margin-inline: auto;
}
</style>