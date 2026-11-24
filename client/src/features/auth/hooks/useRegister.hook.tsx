import type { RegisterFormValues } from "@/features/auth/types/register.types";
import { useState } from "react";
import { useForm } from "react-hook-form";

const useRegister = () => {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>();

  const password = watch("password") || "";

  const fieldRules = {
    name: {
      required: "Name is required.",
    },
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
    password,
    errors,
    isSubmitting,
    showPassword,
    setShowPassword,
  };
};

export default useRegister;
