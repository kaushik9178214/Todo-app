export type signUpForm={
    name:string,
    email:string,
    gender:string;
    age:number,
    password:string,
    confirmPassword:string
}
export type loginForm={
    email:string,
    password:string
}
export type signUpFormError = {
  name: string;
  email: string;
  gender: string;
  age: string;
  password: string;
  confirmPassword: string;
  message:string
};
export type loginFormError={
    email:string;
    password:string;
    message:string;
}
// export type signUpDetails = {
//   name: string;
//   email: string;
//   gender: string;
//   age: number;
//   password: string;
// };
// export type loginDetails={
//     email:string;
//     password:string
// }
export type todo={
    id:number;
    description:string

}
export type gender={
    value:string;
    label:string;
}