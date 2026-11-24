export type RegisterFormValues = {
  name: string;
  email: string;
  password: string;
};

export type RegisterFormProps = {
  onSubmit?: (values: RegisterFormValues) => void | Promise<void>;
};
