import React, { forwardRef } from "react";

const InputField = forwardRef(({ errors, placeholder, type, ...rest }, ref) => {
  return (
    <div className="inputField">
      <input
        ref={ref}
        className={errors ? "inputError" : "inputValid"}
        placeholder={errors ? errors.message : placeholder}
        type={type}
        {...rest}
      />

      <span className="errorSpan">{errors?.message || "\u00A0"}</span>
    </div>
  );
});

InputField.displayName="InputField"
export default InputField;
