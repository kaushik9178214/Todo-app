<template>
  <div>
    <div class="d-flex justify-content-center align-items-center vh-100">
      <div class="border rounded p-4 ">
        <h2>Login Form</h2>
        <LoginComponent
          v-on:loginButtonClicked="authStore.getLoginValidationMessage"
          v-on:redirectToSignUp="authStore.redirectToSignUp"
          v-bind:error="authStore.loginFormError!"
          v-model="authStore.loginForm!"
          class="d-grid gap-2"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeMount } from "vue";
import LoginComponent from "../components/LoginComponent.vue";
import { useAuthStore } from "../store/auth_store";

const authStore = useAuthStore();
onBeforeMount(() => {
  authStore.initializeLogin();
});
</script>

<style scoped></style>
