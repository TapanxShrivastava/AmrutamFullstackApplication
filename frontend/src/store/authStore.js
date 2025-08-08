import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../utils/api';

const useAuthStore = create(
  persist(
    (set, get) => ({
      // State
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // Actions
      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const response = await api.post('/auth/login', { email, password });
          const { data } = response.data;
          
          set({
            user: data,
            token: data.token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });

          // Set token in API headers
          api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
          
          return { success: true };
        } catch (error) {
          const message = error.response?.data?.message || 'Login failed';
          set({
            isLoading: false,
            error: message,
          });
          return { success: false, error: message };
        }
      },

      register: async (userData) => {
        set({ isLoading: true, error: null });
        try {
          const response = await api.post('/auth/register', userData);
          const { data } = response.data;
          
          set({
            user: data,
            token: data.token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });

          // Set token in API headers
          api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
          
          return { success: true };
        } catch (error) {
          const message = error.response?.data?.message || 'Registration failed';
          set({
            isLoading: false,
            error: message,
          });
          return { success: false, error: message };
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          error: null,
        });
        
        // Remove token from API headers
        delete api.defaults.headers.common['Authorization'];
      },

      updateProfile: async (profileData) => {
        set({ isLoading: true, error: null });
        try {
          const response = await api.put('/auth/profile', profileData);
          const { data } = response.data;
          
          set({
            user: { ...get().user, ...data },
            isLoading: false,
            error: null,
          });
          
          return { success: true };
        } catch (error) {
          const message = error.response?.data?.message || 'Profile update failed';
          set({
            isLoading: false,
            error: message,
          });
          return { success: false, error: message };
        }
      },

      changePassword: async (currentPassword, newPassword) => {
        set({ isLoading: true, error: null });
        try {
          await api.put('/auth/change-password', {
            currentPassword,
            newPassword,
          });
          
          set({
            isLoading: false,
            error: null,
          });
          
          return { success: true };
        } catch (error) {
          const message = error.response?.data?.message || 'Password change failed';
          set({
            isLoading: false,
            error: message,
          });
          return { success: false, error: message };
        }
      },

      addAddress: async (addressData) => {
        set({ isLoading: true, error: null });
        try {
          const response = await api.post('/auth/address', addressData);
          const { data } = response.data;
          
          set({
            user: {
              ...get().user,
              addresses: [...(get().user?.addresses || []), data],
            },
            isLoading: false,
            error: null,
          });
          
          return { success: true, data };
        } catch (error) {
          const message = error.response?.data?.message || 'Address addition failed';
          set({
            isLoading: false,
            error: message,
          });
          return { success: false, error: message };
        }
      },

      updateAddress: async (addressId, addressData) => {
        set({ isLoading: true, error: null });
        try {
          const response = await api.put(`/auth/address/${addressId}`, addressData);
          const { data } = response.data;
          
          const updatedAddresses = get().user?.addresses?.map(addr =>
            addr._id === addressId ? data : addr
          ) || [];
          
          set({
            user: {
              ...get().user,
              addresses: updatedAddresses,
            },
            isLoading: false,
            error: null,
          });
          
          return { success: true, data };
        } catch (error) {
          const message = error.response?.data?.message || 'Address update failed';
          set({
            isLoading: false,
            error: message,
          });
          return { success: false, error: message };
        }
      },

      deleteAddress: async (addressId) => {
        set({ isLoading: true, error: null });
        try {
          await api.delete(`/auth/address/${addressId}`);
          
          const updatedAddresses = get().user?.addresses?.filter(
            addr => addr._id !== addressId
          ) || [];
          
          set({
            user: {
              ...get().user,
              addresses: updatedAddresses,
            },
            isLoading: false,
            error: null,
          });
          
          return { success: true };
        } catch (error) {
          const message = error.response?.data?.message || 'Address deletion failed';
          set({
            isLoading: false,
            error: message,
          });
          return { success: false, error: message };
        }
      },

      clearError: () => {
        set({ error: null });
      },

      // Initialize auth state from localStorage
      initializeAuth: () => {
        const { token } = get();
        if (token) {
          api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export default useAuthStore; 