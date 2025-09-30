<template>
  <div class="d-flex justify-content-center align-items-center vh-100">
    <div class="border rounded p-4 w-50">
      <h2>Signup Form</h2>
      <SignUpComponent
        class="d-grid gap-1"
        v-bind:errors="authStore.signUpFormError!"
        v-model="authStore.signupForm!"
        v-on:signUpClicked="authStore.getSignUpValidationMessage()"
      ></SignUpComponent>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeMount } from "vue";
import SignUpComponent from "../components/SignUpComponent.vue";
import { useAuthStore } from "../store/auth_store";
const authStore = useAuthStore();
onBeforeMount(() => {
  authStore.initializeSignupForm();
});
</script>

<style scoped></style>
