import React from "react";
import { useForm } from "react-hook-form";

const Login = () => {
    const {
        register,
        handleSubmit,
        watch,
        formState: {errors},
    } = useForm();
    const onSubmit = (data) => console.log(data)
    console.log(watch("email", "password"))

  return (
    <form className="signupDiv" onSubmit={handleSubmit(onSubmit)}>
      <div className="signup">
        <div className="signupLabel">
          <label htmlFor="">Email</label>
          <label htmlFor="">Password</label>
        </div>
        <div className="signupInput">
          <input className={errors.email ? "inputError" : "inputValid"}
            placeholder={errors.email?"This field is required":"Enter email"}
            defaultValue=""
            {...register("email", { required: true })}
          />

          <input className={errors.password ? "inputError" : "inputValid"}
            placeholder={errors.password?"This field is required":"Enter password"}
            defaultValue=""
            type="password"
            {...register("password", { required: true })}
          />
        </div>
      </div>
      <input className="signupFormInput" type="submit" />
    </form>
  );
};

export default Login;
