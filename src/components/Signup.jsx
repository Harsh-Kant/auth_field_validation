import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { tr } from "zod/v4/locales";

const Signup = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    trigger,
  } = useForm({ mode: "onChange" });

  const password = watch("password");
  const confirmPassword = watch("confirmPassword")
  useEffect(()=>{
    if(confirmPassword){
        trigger("confirmPassword")
    }
  }, [password, confirmPassword, trigger])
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
            placeholder={errors.name ? errors.name.message : "Enter name"}
            defaultValue=""
            {...register("name", { required: "Name is required" })}
          />
          {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}

          <input
            className={errors.email ? "inputError" : "inputValid"}
            placeholder={errors.email ? errors.email.message : "Enter email"}
            defaultValue=""
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Invalid email format",
              },
            })}
          />
          {errors.email && (
            <p style={{ color: "red" }}>{errors.email.message}</p>
          )}

          <input
            className={errors.password ? "inputError" : "inputValid"}
            placeholder={
              errors.password ? errors.password.message : "Enter password"
            }
            defaultValue=""
            type="password"
            {...register("password", { required: "This field is required" })}
          />
          <input
            className={errors.confirmPassword ? "inputError" : "inputValid"}
            placeholder={
              errors.confirmPassword
                ? errors.confirmPassword.message
                : "Confirm password"
            }
            defaultValue=""
            type="password"
            {...register("confirmPassword", {
              required: "This field is required",
              validate: (value) =>
                value === password || "Password does not match",
            })}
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
