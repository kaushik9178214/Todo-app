import { createRouter, createWebHistory } from "vue-router";
import LoginScreen from "../screens/LoginScreen.vue";
import SignUpScreen from "../screens/SignUpScreen.vue";
import TodoScreen from "../screens/TodoScreen.vue";

const routes = [
  {
    path: "/",
    name: "Login",
    component: LoginScreen,
    meta: { requiresAuth: false },
  },
  {
    path: "/SignUp",
    name: "SignUp",
    component: SignUpScreen,
    meta: { requiresAuth: false },
  },
  {
    path: "/Todo",
    name: "Todo",
    component: TodoScreen,
    meta: { requiresAuth: true },
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/", // fallback
  },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});
router.beforeEach((to, _, next) => {
  const token = localStorage.getItem("authToken");

  // Protect /Todo route
  if (to.meta.requiresAuth && !token) {
    next("/"); // redirect to login if not authenticated
  }
  // Redirect logged-in users away from login/signup
  else if ((to.path === "/" || to.path === "/SignUp") && token) {
    next("/Todo"); // already logged in
  } else {
    next(); // allow navigation
  }
});

export default router;
