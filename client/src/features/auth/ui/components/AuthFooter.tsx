import { Link } from "react-router";

interface AuthFooterProps {
  mode: "login" | "register";
}

const AuthFooter = ({ mode }: AuthFooterProps) => {
  const isLogin = mode === "login";

  return (
    <>
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>

        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            {isLogin ? "New here?" : "Already a member?"}
          </span>
        </div>
      </div>

      <p className="text-center text-sm text-muted-foreground">
        {isLogin ? "Don't have an account? " : "Already have an account? "}

        <Link
          to={isLogin ? "/register" : "/login"}
          className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
        >
          {isLogin ? "Create an account" : "Log in"}
        </Link>
      </p>

      <p className="text-center text-xs text-muted-foreground">
        By continuing, you agree to our
        <br />
        <Link to="/term" className="underline underline-offset-4">
          Terms of Service
        </Link>
        {" and "}
        <Link to="/privacy" className="underline underline-offset-4">
          Privacy Policy
        </Link>
        .
      </p>
    </>
  );
};

export default AuthFooter;
