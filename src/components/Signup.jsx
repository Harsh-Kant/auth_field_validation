import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const signupSchema = z
  .object({
    name: z.string().min(1, "Name is required"),
    email: z.email("Email is required"),
    password: z.string().min(8, "Password must be atleast 8 characters"),
    confirmPassword: z.string().min(1, "Confirm Password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Password does not match",
  });

const Signup = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(signupSchema) });
  const onSubmit = (data) => {
    navigate("/login");
  };
  //   console.log(watch(["name", "email", "password", "confirmPassword"]));

  return (
    <form className="signupDiv" onSubmit={handleSubmit(onSubmit)}>
      <div className="signup">
        <div className="signupLabel">
          <label htmlFor="">Name</label>
          <label htmlFor="">Email</label>
          <label htmlFor="">Password</label>
          <label htmlFor="">Confirm password</label>
        </div>
        <div className="signupInput">
          <input
            className={errors.name ? "inputError" : "inputValid"}
            placeholder={"Enter name"}
            defaultValue=""
            {...register("name")}
          />
          {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}

          <input
            className={errors.email ? "inputError" : "inputValid"}
            placeholder={"Enter email"}
            defaultValue=""
            {...register("email")}
          />
          {errors.email && (
            <p style={{ color: "red" }}>{errors.email.message}</p>
          )}

          <input
            className={errors.password ? "inputError" : "inputValid"}
            placeholder={"Enter password"}
            defaultValue=""
            type="password"
            {...register("password")}
          />
          {errors.password && (<p style={{ color: "red" }}>{errors.password.message}</p>)}
          <input
            className={errors.confirmPassword ? "inputError" : "inputValid"}
            placeholder={"Confirm password"}
            defaultValue=""
            type="password"
            {...register("confirmPassword")}
          />
          {errors.confirmPassword && (
            <p style={{ color: "red" }}>{errors.confirmPassword.message}</p>
          )}
        </div>
      </div>
      <input className="signupFormInput" type="submit" />
    </form>
  );
};

export default Signup;
