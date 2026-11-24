interface AuthHeaderProps {
  mode: "login" | "register";
}

const AuthHeader = ({ mode }: AuthHeaderProps) => {
  const isLogin = mode === "login";

  return (
    <header>
      <div className="space-y-3 text-center">
        <h1 className="font-sora text-3xl font-bold tracking-tight">
          {isLogin ? "Welcome back" : "Create an account"}
        </h1>

        <p className="text-sm text-muted-foreground">
          {isLogin
            ? "Sign in to your account to continue."
            : "Enter your details to get started."}
        </p>
      </div>
    </header>
  );
};

export default AuthHeader;
