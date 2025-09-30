<template>
  <div>
    <MDBBtn v-on:click="todoStore.redirectToLogin" class="justify-self-end">Log out</MDBBtn>

    <div
      class="d-flex rounded justify-content-center align-items-center vh-100"
    >
      <div class="border p-3">
        <h2>Todo app</h2>
        <TodoComponent
          :list="todoStore.list"
          v-model="todoStore.task.description"
          @addTaskToList="todoStore.createTodo"
          @removeTodo="todoStore.deleteTodo"
          @editTask="todoStore.editTodo"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { MDBBtn } from "mdb-vue-ui-kit";
import TodoComponent from "../components/TodoComponent.vue";
import { useTodoStore } from "../store/todo_store";
import { onBeforeMount } from "vue";


const todoStore = useTodoStore();
onBeforeMount(()=>{
  todoStore.getTodos();
})
{{}}

</script>

<style scoped></style>
