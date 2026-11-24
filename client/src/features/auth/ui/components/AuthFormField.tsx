import { Field, FieldError, FieldLabel } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import type { ReactNode } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

interface AuthFormFieldProps {
  id: string;
  label: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  error?: string;
  registration: UseFormRegisterReturn;
  endAdornment?: ReactNode;
}

const AuthFormField = ({
  id,
  label,
  type = "text",
  autoComplete,
  placeholder,
  error,
  registration,
  endAdornment,
}: AuthFormFieldProps) => {
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>

      <div className={endAdornment ? "relative" : undefined}>
        <Input
          id={id}
          type={type}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={endAdornment ? "pr-10" : undefined}
          {...registration}
        />

        {endAdornment}
      </div>

      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </Field>
  );
};

export default AuthFormField;
