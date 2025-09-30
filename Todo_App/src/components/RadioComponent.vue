<template>
    <div>
<MDBRadio v-model="model"  name="Gender" :value="value" :label="label"></MDBRadio>
    </div>
</template>

<script setup lang="ts">
import { MDBRadio } from 'mdb-vue-ui-kit';
defineProps<{
    label:string;
    value:string;
    
}>()
const model=defineModel<string>()

</script>

<style scoped>

</style>