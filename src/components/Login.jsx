import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import InputField from "./InputField";

const loginSchema = z.object({
  email: z.email("Email is required"),
  password: z.string().min(1, "Password is required"),
});

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(loginSchema) });
  const onSubmit = (data) => console.log(data);

  return (
    <form className="signupDiv" onSubmit={handleSubmit(onSubmit)}>
      <div className="signup">
        <div className="signupLabel">
          <label htmlFor="">Email</label>
          <span className="errorSpan">{errors?.message || "\u00A0"}</span>
          <label htmlFor="">Password</label>
          <span className="errorSpan">{errors?.message || "\u00A0"}</span>
        </div>
        <div className="signupInput">
          <InputField
            placeholder="Enter email"
            type="text"
            errors={errors.email}
            {...register("email")}
          />
          <InputField
            placeholder="Enter password"
            type="password"
            errors={errors.password}
            { ...register("password") }
          />
        </div>
      </div>
      <input className="signupFormInput" type="submit" />
    </form>
  );
};

export default Login;
