import { Eye, EyeOff } from "lucide-react";
import { FieldGroup, FieldSet } from "@/shared/components/ui/field";
import { Button } from "@/shared/components/ui/button";
import AuthFormField from "@/features/auth/ui/components/AuthFormField";
import useRegister from "@/features/auth/hooks/useRegister.hook";
import type { RegisterFormProps } from "@/features/auth/types/register.types";
import PasswordStrength from "@/features/auth/ui/components/PasswordStrength";

const RegisterForm = ({ onSubmit }: RegisterFormProps) => {
  const {
    fieldRules,
    register,
    handleSubmit,
    password,
    errors,
    isSubmitting,
    showPassword,
    setShowPassword,
  } = useRegister();

  return (
    <form
      onSubmit={handleSubmit(async (values) => onSubmit?.(values))}
      className="w-md"
    >
      <FieldSet>
        <FieldGroup>
          <AuthFormField
            id="name"
            label="Full name"
            autoComplete="name"
            placeholder="What should we call you?"
            error={errors.name?.message}
            registration={register("name", fieldRules.name)}
          />

          <AuthFormField
            id="email"
            label="Email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            error={errors.email?.message}
            registration={register("email", fieldRules.email)}
          />

          <AuthFormField
            id="password"
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="Create a strong password"
            autoComplete="current-password"
            error={errors.password?.message}
            registration={register("password", fieldRules.password)}
            endAdornment={
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute top-1/2 right-1 -translate-y-1/2 active:translate-y-[-50%]"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </Button>
            }
          />
          <PasswordStrength password={password} />

          <Button type="submit" className="py-5" disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Log in"}
          </Button>
        </FieldGroup>
      </FieldSet>
    </form>
  );
};

export default RegisterForm;
