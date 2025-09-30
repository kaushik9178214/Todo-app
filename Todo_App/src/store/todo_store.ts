import { defineStore } from "pinia";
import { ref } from "vue";
import type { todo } from "../types";
import { api } from "../axios";
import { useRouter } from "vue-router";

export const useTodoStore = defineStore("todo", () => {
  const router = useRouter();
  const task = ref<todo>({ id: 0, description: "" });
  const list = ref<todo[]>([]);

  const getToken = (): string | null => {
    return localStorage.getItem("authToken");
  };

  const redirectToLogin = () => {
    localStorage.removeItem("authToken"); // clear invalid token
    router.push("/"); // redirect to login
  };

  const createTodo = async () => {
    const token = getToken();
    if (!token) {
      console.warn("No token found, redirecting to login");
      redirectToLogin();
      return;
    }
    if (!task.value?.description.trim()) return;

    try {
      const response = await api.post<todo>(
        "/user/toDo",
        { description: task.value.description },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      list.value.push(response.data);
      task.value.description = "";
      console.log("Todo created:", response.data);
    } catch (e: any) {
      console.error("Error creating todo:", e);
      if (e.response?.status === 400 || e.response?.data?.errors?.token) {
        redirectToLogin();
      }
    }
  };

  const getTodos = async () => {
    const token = getToken();
    if (!token) {
      console.warn("No token found, redirecting to login");
      redirectToLogin();
      return;
    }

    try {
      const response = await api.get("/user/toDo", {
        headers: { Authorization: `Bearer ${token}` },
      });
      list.value = response.data;
      console.log("Todos fetched:", list.value);
    } catch (e: any) {
      console.error("Error fetching todos:", e);
      if (e.response?.status === 400 || e.response?.data?.errors?.token) {
        redirectToLogin();
      }
    }
  };

  const deleteTodo = async (id: number) => {
    const token = getToken();
    if (!token) return redirectToLogin();

    try {
      await api.delete(`/user/toDo/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      list.value = list.value.filter((todo) => todo.id !== id);
      console.log("Todo deleted:", id);
    } catch (e: any) {
      console.error("Error deleting todo:", e);
      if (e.response?.status === 401 || e.response?.data?.errors?.token) {
        redirectToLogin();
      }
    }
  };

  const editTodo = async (id: number, description: string) => {
    const token = getToken();
    if (!token) return redirectToLogin();

    try {
      const response = await api.put(
        `/user/toDo/${id}`,
        { description },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const index = list.value.findIndex((todo) => todo.id === id);
      if (index !== -1) list.value[index] = response.data;
      console.log("Todo updated:", response.data);
    } catch (e: any) {
      console.error("Error updating todo:", e);
      if (e.response?.status === 401 || e.response?.data?.errors?.token) {
        redirectToLogin();
      }
    }
  };

  return {
    task,
    list,
    createTodo,
    getTodos,
    deleteTodo,
    editTodo,
    redirectToLogin,
  };
});
