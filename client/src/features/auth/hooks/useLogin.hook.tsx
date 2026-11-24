import type { LoginFormValues } from "@/features/auth/types/login.types";
import { useState } from "react";
import { useForm } from "react-hook-form";

const useLogin = () => {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>();

  const fieldRules = {
    email: {
      required: "Email is required.",
      pattern: {
        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: "Enter a valid email address.",
      },
    },
    password: {
      required: "Password is required.",
      minLength: {
        value: 6,
        message: "Password must be at least 6 characters",
      },
    },
  };

  return {
    fieldRules,
    register,
    handleSubmit,
    errors,
    isSubmitting,
    showPassword,
    setShowPassword,
  };
};

export default useLogin;
