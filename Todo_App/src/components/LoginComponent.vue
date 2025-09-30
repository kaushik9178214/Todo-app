<template>
  <div>
    <MDBInput
      v-model="model.email"
      label="Enter your registered mail"
      type="email"
    >
    </MDBInput>
    <div class="text-danger">{{ error?.email }}</div>
    <PasswordComponent
      v-model="model.password"
      label="Enter your password"
    ></PasswordComponent>
    <div class="text-danger">{{ error?.password }}</div>
    <div class="text-danger">{{ error?.message }}</div>
    <div class="text-center d-flex  justify-content-between">
      <MDBBtn v-on:click="loginUser">Login</MDBBtn>
    
    <MDBBtn v-on:click="redirectToSignUp">Create User</MDBBtn>
    </div>
  </div>
</template>

<script setup lang="ts">
import { MDBBtn, MDBInput } from "mdb-vue-ui-kit";
import PasswordComponent from "./PasswordComponent.vue";
import type {  loginForm, loginFormError } from "../types";
const model = defineModel<loginForm>({ required: true });
defineProps<{
  error?: loginFormError;
}>();
const emit = defineEmits<{
  (e: "loginButtonClicked"): void;
  (e:"redirectToSignUp"):void
}>();
const loginUser = (): void => {
  emit("loginButtonClicked");
};
const redirectToSignUp=()=>{
  emit("redirectToSignUp");
}

</script>

<style scoped></style>
