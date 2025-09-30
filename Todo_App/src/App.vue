<template>
  <!-- <SignUpScreen /> -->
  <!-- <LoginScreen /> -->
  <!-- <TodoScreen></TodoScreen> -->
   <RouterView></RouterView>
</template>

<script setup lang="ts">
import { RouterView } from "vue-router";
import LoginScreen from "./screens/LoginScreen.vue";
import SignUpScreen from "./screens/SignUpScreen.vue";
import TodoScreen from "./screens/TodoScreen.vue";
</script>

<style scoped></style>
