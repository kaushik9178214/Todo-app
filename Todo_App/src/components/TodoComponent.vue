<template>
  <div>
    <!-- Add new task -->
    <div class="d-flex gap-2 mb-2">
      <MDBInput v-model="model" type="text" label="Add your task"></MDBInput>
      <MDBBtn color="success" @click="addTask">Add</MDBBtn>
    </div>

    <!-- List of tasks -->
    <div v-if="!list.length">Please add a task</div>
    <div v-else>
      <div v-for="(todo, index) in list" :key="todo.id" class="mb-2">
        <!-- Display task -->
        <div
          v-if="editingIndex !== index"
          class="d-flex gap-2 align-items-center"
        >
          <div>{{ todo.description }}</div>
          <MDBIcon
            icon="edit"
            iconStyle="far"
            @click="enableEditor(index, todo.description)"
          />
          <MDBIcon
            icon="trash"
            iconStyle="fas"
            class="text-danger"
            @click="deleteTask(todo.id)"
          />
        </div>

        <!-- Edit task -->
        <div v-else class="d-flex gap-2 align-items-center">
          <MDBInput v-model="newTask" type="text"></MDBInput>
          <MDBIcon
            icon="check"
            iconStyle="fas"
            class="text-success"
            @click="saveEditedTask(todo.id)"
          />
          <MDBIcon
            icon="times"
            iconStyle="fas"
            class="text-danger"
            @click="cancelEdit"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { MDBBtn, MDBIcon, MDBInput } from "mdb-vue-ui-kit";
import type { todo } from "../types";

defineProps<{ list: todo[] }>();
const emit = defineEmits<{
  (e: "addTaskToList"): void;
  (e: "removeTodo", id: number): void;
  (e: "editTask", id: number, description: string): void;
}>();
const model = defineModel<string>();

const newTask = ref("");
const editingIndex = ref(-1);

// Add task
const addTask = () => {
  emit("addTaskToList");
  model.value = "";
};

// Delete task
const deleteTask = (id: number) => {
  emit("removeTodo", id);
};

// Edit task
const enableEditor = (index: number, description: string) => {
  editingIndex.value = index;
  newTask.value = description;
};

const saveEditedTask = (id: number) => {
  if (!newTask.value.trim()) return;
  emit("editTask", id, newTask.value);
  editingIndex.value = -1;
  newTask.value = "";
};

const cancelEdit = () => {
  editingIndex.value = -1;
};
</script>

<style scoped></style>
