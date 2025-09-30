<template>
  <div>
    <MDBInput
      v-model="model.name"
      label="Enter your name"
      type="text"
    ></MDBInput>
    <div class="text-danger">{{ errors.name }}</div>
    <MDBInput
      v-model="model.email"
      label="Enter your mail"
      type="text"
    ></MDBInput>
    <div class="text-danger">{{ errors.email }}</div>
    <div class>Gender:</div>
    <div>
      <GenderComponent
        v-for="items in genderList"
        v-model="model.gender"
        :label="items.label"
        :value="items.value"
      ></GenderComponent>
      <div>{{ model.gender }}</div>
    </div>

    <div class="text-danger">{{ errors.gender }}</div>
    <MDBInput
      v-model="model.age"
      label="Enter your age"
      type="number"
      min="1"
      max="100"
    ></MDBInput>
    <div class="text-danger">{{ errors.age }}</div>
    <PasswordComponent
      v-model="model.password"
      label="Enter your password"
    ></PasswordComponent>
    <div class="text-danger">{{ errors.password }}</div>
    <PasswordComponent
      v-model="model.confirmPassword"
      label="Re-enter your password"
    />
    <div class="text-danger">{{ errors.confirmPassword }}</div>
    <div class="text-danger">{{ errors.message }}</div>
    <div class="text-center">
      <MDBBtn @click="signUpClicked">Sign up</MDBBtn>
    </div>
  </div>
</template>

<script setup lang="ts">
import { MDBBtn, MDBInput } from "mdb-vue-ui-kit";
import PasswordComponent from "./PasswordComponent.vue";
import type { gender, signUpForm, signUpFormError } from "../types";
import GenderComponent from "./RadioComponent.vue";
import { ref } from "vue";
const model = defineModel<signUpForm>({ required: true });
const genderList = ref<gender[]>([
  { value: "m", label: "Male" },
  { value: "f", label: "Female" },
]);
defineProps<{
  errors: signUpFormError;
}>();
const emit = defineEmits<{
  (e: "signUpClicked"): void;
}>();
function signUpClicked(): void {
  emit("signUpClicked");
}
</script>

<style scoped></style>
