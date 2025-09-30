import { defineStore } from "pinia";
import type {
  loginFormError,
  loginForm,
  signUpForm,
  signUpFormError,
} from "../types";
import { ref } from "vue";
import { api } from "../axios";
import { useRouter } from "vue-router";

export const useAuthStore = defineStore("auth", () => {
  const router = useRouter();
  const signupForm = ref<signUpForm | undefined>();
  const loginForm = ref<loginForm | undefined>();
  const signUpFormError = ref<signUpFormError | undefined>();
  const loginFormError = ref<loginFormError | undefined>();
  const token = ref("");
  const initializeSignupForm = (): void => {
    signupForm.value = {
      name: "",
      email: "",
      gender: "",
      age: 0,
      password: "",
      confirmPassword: "",
    };
    signUpFormError.value = {
      name: "",
      email: "",
      gender: "",
      age: "",
      password: "",
      confirmPassword: "",
      message: "",
    };
  };
  function initializeLogin(): void {
    loginForm.value = { email: "", password: "" };
    loginFormError.value = { email: "", password: "", message: "" };
  }

  const validateSignUpForm = (): boolean => {
    signUpFormError.value = {
      name: "",
      email: "",
      gender: "",
      age: "",
      password: "",
      confirmPassword: "",
      message: "",
    };
    const valid = ref<boolean>(true);
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!signupForm.value!.name.trim()) {
      signUpFormError.value!.name = "Name cannot be empty";
      valid.value = false;
    }
    if (!signupForm.value!.email.trim()) {
      signUpFormError.value!.email = "Email cannot be empty";
      valid.value = false;
    }
    if (!signupForm.value!.gender.trim()) {
      signUpFormError.value!.gender = "Please select a gender";
      valid.value = false;
    }

    if (!signupForm.value!.password) {
      signUpFormError.value!.password = "Password cannot be empty";
      valid.value = false;
    }
    if (!signupForm.value!.confirmPassword) {
      signUpFormError.value!.confirmPassword =
        "Confirm password cannot be empty";
      valid.value = false;
    }
    if (signupForm.value!.age < 1 || signupForm.value!.age > 100) {
      signUpFormError.value!.age = "Invalid age";
      valid.value = false;
    }
    if (
      !regex.test(signupForm.value!.email) &&
      signupForm.value!.email.trim() != ""
    ) {
      signUpFormError.value!.email = "Invalid email";
      valid.value = false;
    }
    if (
      signupForm.value!.password.trim() != "" &&
      signupForm.value!.confirmPassword.trim() != "" &&
      signupForm.value!.password != signupForm.value!.confirmPassword
    ) {
      signupForm.value!.confirmPassword = "Passwords do not match";
      valid.value = false;
    }
    return valid.value;
  };

  const getSignUpValidationMessage = async () => {
    if (!validateSignUpForm()) return;

    try {
      const response = await api.get("/registerUserGet", {
        params: {
          name: signupForm.value?.name.trim(),
          email: signupForm.value?.email.trim(),
          gender: signupForm.value?.gender.trim().charAt(0),
          age: signupForm.value?.age,
          password: signupForm.value?.password.trim(),
        },
      });

      if (response.status === 200 && response.data.jwtToken) {
        // store the JWT token
        const token = response.data.jwtToken;
        localStorage.setItem("authToken", token);
        console.log("Signup successful, token stored:", token);

        router.push("/Todo"); // redirect to todo after signup
      }

      return response;
    } catch (err: any) {
      if (err.response?.data?.errors?.email) {
        signUpFormError.value!.message = err.response.data.errors.email;
      } else {
        signUpFormError.value!.message = "Something went wrong";
      }
      console.log(err);
    }
  };
  const validateLoginForm = (): boolean => {
    loginFormError.value = { email: "", password: "", message: "" };
    const valid = ref<boolean>(true);
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!loginForm.value!.password.trim()) {
      loginFormError.value!.password = "Password cannot be empty";
      valid.value = false;
    }
    if (!loginForm.value!.email.trim()) {
      loginFormError.value!.email = "Email cannot be empty";
      valid.value = false;
    }
    if (
      !regex.test(loginForm.value!.email) &&
      loginForm.value!.email.trim() != ""
    ) {
      loginFormError.value!.email = "Invalid email";
      valid.value = false;
    }
    return valid.value;
  };
  const getLoginValidationMessage = async () => {
    if (!validateLoginForm()) {
      return;
    }
    try {
      const response = await api.post("/login", loginForm.value);
      console.log("Login response:", response.data);

      // Store the actual token
      token.value = response.data.jwtToken;
      if (!token.value) {
        console.error("Token is missing in response!");
        return;
      }
      localStorage.setItem("authToken", token.value);
      console.log("Login successful, token stored:", token.value);

      // Redirect to Todo page
      router.push("/Todo");

      return response;
    } catch (e: any) {
      if (e.response?.data?.errors?.message) {
        loginFormError.value!.message = e.response.data.errors.message;
      } else {
        loginFormError.value!.message = "Something went wrong";
      }
      console.log(e);
    }
  };
  const redirectToSignUp = () => {
    router.push("/SignUp");
  };
  return {
    signupForm,
    initializeSignupForm,
    loginForm,
    initializeLogin,
    signUpFormError,
    loginFormError,
    getSignUpValidationMessage,
    getLoginValidationMessage,
    redirectToSignUp,
  };
});
