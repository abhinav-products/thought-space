import AuthFooter from "@/features/auth/ui/components/AuthFooter";
import AuthHeader from "@/features/auth/ui/components/AuthHeader";
import LoginForm from "@/features/auth/ui/components/forms/Login.form";
import GoogleAuthButton from "@/features/auth/ui/components/GoogleAuthBtn";
import GoBackBtn from "@/shared/components/btns/go-back-btn";

const LoginPage = () => {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center bg-background px-4 py-20 sm:px-6 sm:py-24">
      <GoBackBtn className="absolute top-4 left-4 sm:top-8 sm:left-12" />
      <div className="w-full max-w-md space-y-4">
        <AuthHeader mode="login" />
        <LoginForm />
        <GoogleAuthButton />
        <AuthFooter mode="login" />
      </div>
    </main>
  );
};

export default LoginPage;
