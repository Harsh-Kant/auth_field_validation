import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const loginSchema = z.object({
    email: z.email("Email is required"),
    password: z.string().min(1, "Password is required")
})

const Login = () => {
    const {
        register,
        handleSubmit,
        formState: {errors}
    } = useForm({resolver:zodResolver(loginSchema)})
    const onSubmit = (data) => console.log(data)

  return (
    <form className="signupDiv" onSubmit={handleSubmit(onSubmit)}>
      <div className="signup">
        <div className="signupLabel">
          <label htmlFor="">Email</label>
          <label htmlFor="">Password</label>
        </div>
        <div className="signupInput">
          <input className={errors.email ? "inputError" : "inputValid"}
            placeholder={errors.email?errors.email.message:"Enter email"}
            defaultValue=""
            {...register("email")}
          />
          {errors.email&&(<p style={{color:"red"}}>{errors.email.message}</p>)}

          <input className={errors.password ? "inputError" : "inputValid"}
            placeholder={errors.password?errors.password.message:"Enter password"}
            defaultValue=""
            type="password"
            {...register("password")}
          />
          {errors.password&&(<p style={{color:"red"}}>{errors.password.message}</p>)}
        </div>
      </div>
      <input className="signupFormInput" type="submit" />
    </form>
  );
};

export default Login;
