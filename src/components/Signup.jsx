import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import InputField from "./InputField";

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
    console.log(data)
    navigate("/login");
  };
  //   console.log(watch(["name", "email", "password", "confirmPassword"]));

  return (
    <form className="signupDiv" onSubmit={handleSubmit(onSubmit)}>
      <div className="signup">
        <div className="signupLabel">
          <label htmlFor="">Name</label>
          <span className="errorSpan">{errors?.message || "\u00A0"}</span>
          <label htmlFor="">Email</label>
          <span className="errorSpan">{errors?.message || "\u00A0"}</span>
          <label htmlFor="">Password</label>
          <span className="errorSpan">{errors?.message || "\u00A0"}</span>
          <label htmlFor="">Confirm password</label>
          <span className="errorSpan">{errors?.message || "\u00A0"}</span>
        </div>
        <div className="signupInput">
          <InputField
            placeholder="Enter name"
            type="text"
            errors={errors.name}
            {...register("name")}
          />
          <InputField
            placeholder="Enter email"
            type="email"
            errors={errors.email}
            {...register("email")}
          />
          <InputField
            placeholder="Enter password"
            type="password"
            errors={errors.password}
            {...register("password")}
          />
          <InputField
            placeholder="Confirm password"
            type="password"
            errors={errors.confirmPassword}
            {...register("confirmPassword")}
          />
        </div>
      </div>
      <input className="signupFormInput" type="submit" />
    </form>
  );
};

export default Signup;
