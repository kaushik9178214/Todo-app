<template>
  <div>
    <MDBInput
      :label="label"
      inputGroup
      :type="toggleIcon ? 'password' : 'text'"
      v-model="model"
      ><MDBIcon
        class="fixed"
        :icon="toggleIcon ? 'eye' : 'eye-slash'"
        @click="toggleIcon = !toggleIcon"
        iconStyle="fas"
      ></MDBIcon
    ></MDBInput>
  </div>
</template>

<script setup lang="ts">
import { MDBIcon, MDBInput } from "mdb-vue-ui-kit";
import { ref } from "vue";
const toggleIcon = ref<boolean>(true);
defineProps<{
  label:string;
}>()
const model=defineModel<string>()
</script>

<style scoped>
.fixed {
  position: absolute;
  right: 0.7rem;
  top: 0.5rem;
}
</style>
