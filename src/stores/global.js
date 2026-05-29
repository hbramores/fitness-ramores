import { defineStore } from 'pinia';
import { reactive } from 'vue';
import api from '../../api';

export const useGlobalStore = defineStore('global', () => {

  const user = reactive({
    token: localStorage.getItem('token'),
    email: null
  });

  async function getUserDetails(token) {

    if (!token) {
      user.token = null;
      user.email = null;
      return;
    }

    try {
      const { data } = await api.get('/users/details', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      user.token = token;
      user.email = data?.email || null;

    } catch (error) {
      localStorage.removeItem('token');
      user.token = null;
      user.email = null;
    }
  }

  return {
    user,
    getUserDetails
  };
});